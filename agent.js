// agent.js - the agent loop. Calls Fireworks (OpenAI-style chat completions) with FULL history every turn.
// The Gemini version is kept in agent.gemini.js.
const { declarations, runTool } = require('./tools');

// US-only: the us.api host AND the "-us" model ID must both stay, so model processing remains in the US.
// Never add a fallback to another host or model.
const URL = 'https://us.api.fireworks.ai/inference/v1/chat/completions';
const MODEL = 'accounts/fireworks/routers/deepseek-v4p1-flash-1214-us';
const MAX_STEPS = 8;
const MAX_TOKENS = 4096; // includes reasoning tokens
const TIMEOUT_MS = 90000; // per request
const TOOLS = declarations.map((d) => ({ type: 'function', function: d }));

const SYSTEM = `You are an Engine Supply Risk analyst for Indian fighter jets (Tejas), using public information only.
Be concise. Use the tools to get facts; never invent numbers. Cite which tool gave each fact, e.g. (lookup_engine).
For questions about supply risk or dependence, also call search_news for recent developments (use days=30 to 90) before giving your verdict. When comparing engines, use calculate_gap (Kaveri best thrust vs the thrust of the engine it would replace) rather than doing the maths yourself.
If a tool returns an error, read it and retry with corrected arguments.
End with a clear VERDICT and a confidence level (low/medium/high).`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// One Fireworks call with friendly errors and a single retry on 429/503.
async function callFireworks(body) {
  const key = (process.env.FIREWORKS_API_KEY || '').trim();
  if (!key || key === 'your_key_here') throw new Error('FIREWORKS_API_KEY is not set. Add it to .env (see .env.example) and restart.');
  const scrub = (s) => String(s).split(key).join('[redacted]'); // the key must never reach the UI or logs
  for (let attempt = 0; attempt < 2; attempt++) {
    let res, raw;
    try {
      res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify(body),
        redirect: 'error', // never follow a redirect off the US host
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      raw = await res.text();
    } catch (e) {
      if (e.name === 'TimeoutError') throw new Error(`Fireworks did not respond within ${TIMEOUT_MS / 1000}s. Try again.`);
      throw new Error(scrub(`Could not reach Fireworks: ${e.cause?.message || e.message}`));
    }
    let data = {};
    try { data = JSON.parse(raw) || {}; } catch { /* non-JSON body */ }
    if (res.ok) return data;
    if ((res.status === 429 || res.status === 503) && attempt === 0) { await sleep(2000); continue; }
    const detail = data.error?.message || (typeof data.error === 'string' ? data.error : res.statusText);
    const friendly = {
      400: 'Fireworks rejected the request (400)', 401: 'Invalid API key (401). Check FIREWORKS_API_KEY in .env',
      403: 'API key not permitted (403). Check the key and account access', 404: 'Model or endpoint not found (404)',
      429: 'Fireworks rate limit/quota hit (429). Wait a minute and retry',
      500: 'Fireworks server error (500). Try again', 503: 'Fireworks is overloaded (503). Try again shortly',
    }[res.status] || `Fireworks error ${res.status}`;
    throw new Error(scrub(`${friendly}: ${detail}`));
  }
}

// Tool arguments arrive as a JSON string. Returns {args} or {error}.
function parseArgs(text) {
  try {
    const args = JSON.parse(text || '{}');
    if (args && typeof args === 'object' && !Array.isArray(args)) return { args };
  } catch { /* reported below */ }
  return { error: `Arguments were not a valid JSON object: ${String(text).slice(0, 200)}. Call the tool again with valid JSON.` };
}

// emit(event) streams steps to the UI; log collects all raw requests/responses.
async function runAgent(question, emit, log) {
  const t0 = Date.now();
  const send = (e) => emit({ ...e, elapsed_ms: Date.now() - t0 });
  const messages = [{ role: 'system', content: SYSTEM }, { role: 'user', content: question }];
  send({ type: 'user', text: question });

  for (let step = 1; step <= MAX_STEPS; step++) {
    const body = {
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [...messages], // full history every turn (copied so the log shows what was sent)
      tools: TOOLS,
    };
    let data;
    try { data = await callFireworks(body); }
    catch (e) { log.push({ step, request: body, error: e.message }); send({ type: 'error', step, text: e.message }); return; }
    log.push({ step, request: body, response: data });

    const choice = data.choices?.[0];
    const msg = choice?.message;
    const reason = choice?.finish_reason || 'unknown';
    if (reason === 'length') {
      send({ type: 'error', step, text: `The model's reply was cut off (finish_reason: length, max_tokens ${MAX_TOKENS}). Try a more specific question.` });
      return;
    }
    const calls = msg?.tool_calls || [];
    const text = msg?.content || '';
    if (!calls.length) {
      if (text.trim()) send({ type: 'final', step, text });
      else send({ type: 'error', step, text: `Fireworks returned no content (finish_reason: ${reason}).` });
      return;
    }

    const thought = text || (msg.reasoning_content || '').slice(0, 600);
    if (thought) send({ type: 'thought', step, text: thought });

    const toolCalls = [];
    const toolMessages = [];
    for (const call of calls) {
      const name = call.function?.name;
      const raw = call.function?.arguments;
      const { args, error } = parseArgs(raw);
      send({ type: 'tool_call', step, name, args: args || { raw } });
      const result = error ? { ok: false, error } : await runTool(name, args);
      send({ type: 'tool_result', step, name, result });
      // Don't replay unparseable JSON to the API; the tool message carries the error.
      // Empty arguments are not valid JSON either, so those are replayed as '{}' too.
      toolCalls.push(error || !raw ? { ...call, function: { ...call.function, arguments: '{}' } } : call);
      toolMessages.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify(result) });
    }

    // reasoning_content is sent back as received: Fireworks requires it for reasoning across tool calls.
    const assistant = { role: 'assistant', content: text, tool_calls: toolCalls };
    if (msg.reasoning_content) assistant.reasoning_content = msg.reasoning_content;
    messages.push(assistant, ...toolMessages);
  }
  send({ type: 'error', step: MAX_STEPS, text: `Stopped after ${MAX_STEPS} steps without a final answer. Try a more specific question.` });
}

module.exports = { runAgent };

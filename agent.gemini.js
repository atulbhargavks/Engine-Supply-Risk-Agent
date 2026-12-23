// agent.js - the agent loop. Calls Gemini with FULL history every turn.
const { declarations, runTool } = require('./tools');

const MODEL = 'gemini-3.5-flash-lite';
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const MAX_STEPS = 8;

const SYSTEM = `You are an Engine Supply Risk analyst for Indian fighter jets (Tejas), using public information only.
Be concise. Use the tools to get facts; never invent numbers. Cite which tool gave each fact, e.g. (lookup_engine).
For questions about supply risk or dependence, also call search_news for recent developments (use days=30 to 90) before giving your verdict. When comparing engines, use calculate_gap (Kaveri best thrust vs the thrust of the engine it would replace) rather than doing the maths yourself.
If a tool returns an error, read it and retry with corrected arguments.
End with a clear VERDICT and a confidence level (low/medium/high).`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// One Gemini call with friendly errors and a single retry on 429/503.
async function callGemini(body) {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === 'your_key_here') throw new Error('GEMINI_API_KEY is not set. Copy .env.example to .env and add your key.');
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return data;
    if ((res.status === 429 || res.status === 503) && attempt === 0) { await sleep(2000); continue; }
    const detail = data?.error?.message || res.statusText;
    const friendly = {
      400: 'Gemini rejected the request (400)', 401: 'Invalid API key (401). Check GEMINI_API_KEY in .env',
      403: 'API key not permitted (403). Check key restrictions', 429: 'Gemini rate limit/quota hit (429). Wait a minute and retry',
      503: 'Gemini is overloaded (503). Try again shortly',
    }[res.status] || `Gemini error ${res.status}`;
    throw new Error(`${friendly}: ${detail}`);
  }
}

// emit(event) streams steps to the UI; log collects all raw requests/responses.
async function runAgent(question, emit, log) {
  const t0 = Date.now();
  const send = (e) => emit({ ...e, elapsed_ms: Date.now() - t0 });
  const contents = [{ role: 'user', parts: [{ text: question }] }];
  send({ type: 'user', text: question });

  for (let step = 1; step <= MAX_STEPS; step++) {
    const body = {
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents, // full history every turn
      tools: [{ functionDeclarations: declarations }],
    };
    let data;
    try { data = await callGemini(body); }
    catch (e) { log.push({ step, request: body, error: e.message }); send({ type: 'error', step, text: e.message }); return; }
    log.push({ step, request: body, response: data });

    const cand = data.candidates?.[0];
    const parts = cand?.content?.parts;
    if (!parts?.length) {
      send({ type: 'error', step, text: `Gemini returned no content (finishReason: ${cand?.finishReason || 'unknown'}).` });
      return;
    }
    contents.push({ role: 'model', parts }); // keep model turn (incl. functionCall) in history

    const calls = parts.filter((p) => p.functionCall);
    const text = parts.filter((p) => p.text).map((p) => p.text).join('\n');

    if (!calls.length) { send({ type: 'final', step, text }); return; }

    if (text) send({ type: 'thought', step, text });
    const responseParts = [];
    for (const { functionCall: fc } of calls) {
      send({ type: 'tool_call', step, name: fc.name, args: fc.args || {} });
      const result = await runTool(fc.name, fc.args);
      send({ type: 'tool_result', step, name: fc.name, result });
      responseParts.push({ functionResponse: { name: fc.name, response: result } });
    }
    contents.push({ role: 'user', parts: responseParts });
  }
  send({ type: 'error', step: MAX_STEPS, text: `Stopped after ${MAX_STEPS} steps without a final answer. Try a more specific question.` });
}

module.exports = { runAgent };

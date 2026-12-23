// tools.js - the 4 tools. Each has a Gemini function declaration + execute().
// Every execute() returns {ok:true,...} or {ok:false,error:"actionable message"}.
const fs = require('fs');
const path = require('path');

const readJson = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));

// ---- 1. lookup_engine ----
const AIRCRAFT = ['Tejas Mk1', 'Tejas Mk1A', 'Tejas Mk2'];
function lookup_engine({ aircraft } = {}) {
  if (typeof aircraft !== 'string' || !aircraft.trim())
    return { ok: false, error: `Missing 'aircraft'. Valid options: ${AIRCRAFT.join(', ')}` };
  // loose match: ignore case, spaces, dashes ("tejas mk 1a" -> "tejasmk1a")
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const key = AIRCRAFT.find((a) => norm(a) === norm(aircraft));
  if (!key) return { ok: false, error: `Unknown aircraft '${aircraft}'. Valid options: ${AIRCRAFT.join(', ')}` };
  const db = readJson('engines.json');
  return { ok: true, aircraft: key, ...db.aircraft[key], note: db.note };
}

// ---- 2. get_kaveri_milestones ----
function get_kaveri_milestones() {
  try { return { ok: true, ...readJson('kaveri.json') }; }
  catch (e) { return { ok: false, error: `Could not read kaveri.json: ${e.message}` }; }
}

// ---- 3. calculate_gap ----
function calculate_gap({ current, target } = {}) {
  for (const [name, v] of [['current', current], ['target', target]]) {
    if (typeof v !== 'number' || !Number.isFinite(v))
      return { ok: false, error: `'${name}' must be a number (got ${JSON.stringify(v)}). Example: current=73, target=98 (kN).` };
    if (v < 0) return { ok: false, error: `'${name}' must not be negative (got ${v}).` };
  }
  if (target <= 0) return { ok: false, error: `'target' must be greater than 0 (got ${target}).` };
  const r = (n) => Math.round(n * 100) / 100;
  const gap = target - current;
  return {
    ok: true, current, target, gap: r(gap),
    percent_of_target_achieved: r((current / target) * 100),
    percent_shortfall: r((gap / target) * 100),
    note: 'Values are assumed to be in kN (thrust). A negative gap means current exceeds target.',
  };
}

// ---- 4. search_news (Google News RSS, regex-parsed) ----
const decode = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
const tag = (xml, t) => { const m = xml.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? decode(m[1]) : ''; };

async function search_news({ topic, days = 30 } = {}) {
  if (typeof topic !== 'string' || !topic.trim())
    return { ok: false, error: "'topic' is empty. Provide a short search phrase, e.g. 'Tejas F404 engine delay'." };
  days = Math.round(Number(days));
  if (!Number.isFinite(days)) days = 30;
  days = Math.min(90, Math.max(1, days));
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(topic + ` when:${days}d`)}&hl=en-IN&gl=IN&ceid=IN:en`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 6).map((m) => ({
      title: tag(m[1], 'title'), source: tag(m[1], 'source'), date: tag(m[1], 'pubDate'), link: tag(m[1], 'link'),
    }));
    if (!items.length)
      return { ok: false, error: `No news found for '${topic}' in the last ${days} days. Try a broader topic or more days (max 90).` };
    return { ok: true, topic, days, count: items.length, items };
  } catch (e) {
    return { ok: false, error: `News fetch failed: ${e.message}. Try again or a simpler topic.` };
  }
}

// ---- Registry: declarations (sent to Gemini) + execute functions ----
const tools = [
  { name: 'lookup_engine', execute: lookup_engine,
    description: 'Look up which engine powers a Tejas variant: supplier, thrust, orders, deliveries, dates and dependency notes (from local public-info data).',
    parameters: { type: 'object', properties: { aircraft: { type: 'string', enum: AIRCRAFT, description: 'Tejas variant' } }, required: ['aircraft'] } },
  { name: 'get_kaveri_milestones', execute: get_kaveri_milestones,
    description: 'Get the Kaveri engine programme status: test history, thrust achieved vs target (kN), partnerships, current direction and sources.',
    parameters: { type: 'object', properties: {} } },
  { name: 'calculate_gap', execute: calculate_gap,
    description: 'Compute the gap between a current value and a target (e.g. thrust in kN): absolute gap, percent of target achieved, percent shortfall.',
    parameters: { type: 'object', properties: { current: { type: 'number', description: 'Current/achieved value (kN)' }, target: { type: 'number', description: 'Target/required value (kN), must be > 0' } }, required: ['current', 'target'] } },
  { name: 'search_news', execute: search_news,
    description: 'Search recent news headlines (Google News RSS) on a topic. Returns up to 6 items with title, source, date, link.',
    parameters: { type: 'object', properties: { topic: { type: 'string', description: 'Search phrase, e.g. "Tejas F404 engine delivery"' }, days: { type: 'integer', minimum: 1, maximum: 90, description: 'Look-back window in days (1-90, default 30)' } }, required: ['topic'] } },
];

const declarations = tools.map(({ name, description, parameters }) => ({ name, description, parameters }));
const byName = Object.fromEntries(tools.map((t) => [t.name, t]));

async function runTool(name, args) {
  const t = byName[name];
  if (!t) return { ok: false, error: `Unknown tool '${name}'. Available: ${Object.keys(byName).join(', ')}` };
  try { return await t.execute(args || {}); }
  catch (e) { return { ok: false, error: `Tool '${name}' crashed: ${e.message}` }; }
}

module.exports = { tools, declarations, runTool };

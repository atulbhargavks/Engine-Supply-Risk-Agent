# Engine Supply Risk Agent

A small standalone web app (Node + Express, no frameworks beyond that) where a Fireworks-hosted DeepSeek agent assesses engine supply risk for India's Tejas fighter jets using **public information only** (supply chain, news, schedules — no engine design). The UI shows every step of the reasoning chain: user query, model thoughts, each tool call and result, and the final verdict.

## Setup
1. Node 18+ required (uses global `fetch`).
2. `npm install`
3. `copy .env.example .env` and put your Fireworks key in `FIREWORKS_API_KEY`. If you already have a `.env`, add that line to it. Restart the server after changes.
4. `npm start` → open http://localhost:3000
5. `npm run test-tools` runs all tools without the LLM (good and bad inputs).

## Architecture
- `server.js` – Express; `POST /api/ask` streams each step as NDJSON; saves a run log.
- `agent.js` – the loop: calls Fireworks chat completions (`accounts/fireworks/routers/deepseek-v4p1-flash-1214-us`, OpenAI-style tool calling) with the **full history** each turn (system prompt, user query, assistant messages incl. `tool_calls` and `reasoning_content`, `tool` results), executes requested tools locally, repeats until plain text. Max 8 steps, 4096 max output tokens and a 90 s timeout per call.
- `agent.gemini.js` – backup of the earlier Gemini version; not loaded by the server. To go back, copy it over `agent.js` and set `GEMINI_API_KEY` in `.env`. That calls Google, so the US-only guarantee no longer applies.
- `tools.js` – 4 tools (declaration + `execute`). Each returns `{ok:true,...}` or `{ok:false,error}`.
- `data/engines.json`, `data/kaveri.json` – approximate public data with sources.
- `public/` – UI (timeline of cards, tools sidebar).

## Tools
| Tool | What it does | Source |
|---|---|---|
| `lookup_engine(aircraft)` | Engine, supplier, thrust, orders, deliveries, dependency for Tejas Mk1/Mk1A/Mk2 | local `engines.json` |
| `get_kaveri_milestones()` | Kaveri tests, thrust achieved vs target, partnerships, status | local `kaveri.json` |
| `calculate_gap(current, target)` | Gap, % achieved, % shortfall (kN) | plain code |
| `search_news(topic, days)` | Up to 6 recent headlines | Google News RSS |

## Tool schemas
The declarations in `tools.js`, shown as JSON. `agent.js` sends each one as `{ "type": "function", "function": <declaration> }`.

### `lookup_engine`
```json
{
  "name": "lookup_engine",
  "description": "Look up which engine powers a Tejas variant: supplier, thrust, orders, deliveries, dates and dependency notes (from local public-info data).",
  "parameters": {
    "type": "object",
    "properties": {
      "aircraft": { "type": "string", "enum": ["Tejas Mk1", "Tejas Mk1A", "Tejas Mk2"], "description": "Tejas variant" }
    },
    "required": ["aircraft"]
  }
}
```

### `get_kaveri_milestones`
```json
{
  "name": "get_kaveri_milestones",
  "description": "Get the Kaveri engine programme status: test history, thrust achieved vs target (kN), partnerships, current direction and sources.",
  "parameters": { "type": "object", "properties": {} }
}
```

### `calculate_gap`
```json
{
  "name": "calculate_gap",
  "description": "Compute the gap between a current value and a target (e.g. thrust in kN): absolute gap, percent of target achieved, percent shortfall.",
  "parameters": {
    "type": "object",
    "properties": {
      "current": { "type": "number", "description": "Current/achieved value (kN)" },
      "target": { "type": "number", "description": "Target/required value (kN), must be > 0" }
    },
    "required": ["current", "target"]
  }
}
```

### `search_news`
```json
{
  "name": "search_news",
  "description": "Search recent news headlines (Google News RSS) on a topic. Returns up to 6 items with title, source, date, link.",
  "parameters": {
    "type": "object",
    "properties": {
      "topic": { "type": "string", "description": "Search phrase, e.g. \"Tejas F404 engine delivery\"" },
      "days": { "type": "integer", "minimum": 1, "maximum": 90, "description": "Look-back window in days (1-90, default 30)" }
    },
    "required": ["topic"]
  }
}
```

## Weekly email
`weekly-report.js` asks the agent for the past week's Tejas engine news (F404, F414, Kaveri) with a risk verdict and emails it, with the headline links, from your Gmail address to itself. It needs Node 20+ (required by nodemailer).

1. Create a Google [app password](https://myaccount.google.com/apppasswords) (needs 2-Step Verification).
2. On GitHub, under Settings → Secrets and variables → Actions, add the secrets `FIREWORKS_API_KEY`, `GMAIL_USER` and `GMAIL_APP_PASSWORD`.
3. It runs every Monday at 08:00 IST. To run it now: Actions tab → Weekly report → Run workflow.

To try it locally, put the same values in `.env` and run `npm run weekly-report`. Add `-- --dry-run` to print the report instead of sending it (only `FIREWORKS_API_KEY` is needed).

- GitHub can delay scheduled runs, and in public repos disables them after 60 days without repository activity.
- The report passes through, and is stored by, Google's Gmail, so the US-only setting under Data residency does not cover it.

## Error handling
- Tools give actionable errors (e.g. `Unknown aircraft 'Mk3'. Valid options: ...`); the model sees them and can retry with corrected args.
- Fireworks HTTP errors (400/401/403/404/429/500/503) become friendly messages; 429/503 are retried once. Timeouts, cut-off replies (`finish_reason: length`) and empty replies are reported as errors.
- Tool arguments that are not valid JSON are returned to the model as that call's error so it can retry.
- Loop stops after 8 steps with a clear message.

## Examples
Which tools the agent used in three real runs. The full conversations, tool calls and results are in [LLM_LOGS.md](LLM_LOGS.md).

| # | Question | Tools used | Model calls |
|---|---|---|---|
| 1 | "Can Kaveri reduce Tejas's dependence on US engines?" | `lookup_engine` ×3, `get_kaveri_milestones` ×1, `calculate_gap` ×2, `search_news` ×2 | 3 |
| 2 | "What is the thrust gap between Kaveri and the Tejas Mk2 F414 engine?" | `lookup_engine` ×1, `get_kaveri_milestones` ×1, `calculate_gap` ×1, `search_news` ×1 | 3 |
| 3 | "Tell me how the Tejas engines and US general electric engines." | `lookup_engine` ×3, `get_kaveri_milestones` ×1, `search_news` ×3, `calculate_gap` ×1 | 3 |

Tool choice is made by the model, so another run may differ. Files in `logs/` dated 2026-12-21 are from the earlier Gemini version.

## Logs
Each run saves `logs/run-<timestamp>.json` with the UI events and every Fireworks request body and response (field `llm_calls`). The API key is sent only in a header and is never logged.

## Security
Keep your key in `.env` (git-ignored). Never commit it.

## Data residency
Model calls go only to `us.api.fireworks.ai` with a `-us` model ID, with no fallback. This US-only setting covers **model calls only**: `search_news` still queries Google News (India edition), and run logs are saved on your machine (the sample runs in `logs/` are also committed to this repository).

## Data caveat
Figures are approximate, from public reporting; verify before relying.

## Roadmap
News monitor with alerts · what-if halted-supply simulator · stock-price/news correlation · multi-agent version · drone component import tracker.

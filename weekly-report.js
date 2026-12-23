// weekly-report.js - runs the agent once and emails the result to yourself via Gmail.
//   npm run weekly-report               send the email
//   npm run weekly-report -- --dry-run  print the report here instead (no Gmail settings needed)
// GitHub Actions logs of a public repo are public: in send mode never print the address,
// password, key or report.
require('dotenv').config({ quiet: true });
const nodemailer = require('nodemailer');
const { runAgent } = require('./agent');

const QUESTION = `Weekly report: what is the past week's news on engines for the Tejas jet (GE F404, GE F414, Kaveri)?
Call search_news with days=7 (not a longer window) for each of the three engines.
Summarise the week's developments, then give a supply risk VERDICT with a confidence level (low/medium/high).
State clearly that the news claims rest on headlines only; the articles were not read.
Reply in plain text without Markdown.`;

const env = (name) => (process.env[name] || '').trim();

// Removes secrets from anything that is about to be printed.
function scrub(text) {
  const password = env('GMAIL_APP_PASSWORD');
  const secrets = [env('GMAIL_USER'), password, password.replace(/\s/g, ''), env('FIREWORKS_API_KEY')];
  return secrets.filter(Boolean).reduce((out, s) => {
    const pattern = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return out.replace(new RegExp(pattern, 'gi'), '[redacted]');
  }, String(text));
}

// Runs the agent and returns its answer plus every search_news result.
async function askAgent() {
  let answer = '';
  let error = '';
  const searches = [];
  await runAgent(QUESTION, (e) => {
    if (e.type === 'final') answer = e.text;
    if (e.type === 'error') error = e.text;
    if (e.type === 'tool_result' && e.name === 'search_news') searches.push(e.result);
  }, []);
  if (error || !answer) throw new Error(`Agent failed: ${error || 'no final answer'}`);
  return { answer, searches };
}

function buildReport(date, { answer, searches }) {
  const headlines = new Map(); // by link, so overlapping searches don't repeat a story
  for (const s of searches) {
    if (!s.ok) continue;
    for (const item of s.items) headlines.set(item.link, item);
  }
  const list = [...headlines.values()].map((h, i) => `${i + 1}. ${h.title}\n   ${h.date}\n   ${h.link}`);
  const notes = ['News claims rest on headlines only; the articles were not read.'];
  const windows = [...new Set(searches.filter((s) => s.ok && s.days !== 7).map((s) => s.days))];
  if (windows.length) notes.push(`Some headlines come from a wider search window (${windows.join(', ')} days); check the dates.`);
  const failed = searches.filter((s) => !s.ok).length;
  if (failed) notes.push(`${failed} news search(es) returned an error or no results, so coverage may be incomplete.`);

  return {
    subject: `Tejas engine weekly report - ${date}`,
    text: [
      answer.trim(),
      `Headlines returned by search_news:\n${list.join('\n') || 'None.'}`,
      notes.join('\n'),
    ].join('\n\n') + '\n',
  };
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const required = ['FIREWORKS_API_KEY', ...(dryRun ? [] : ['GMAIL_USER', 'GMAIL_APP_PASSWORD'])];
  const missing = required.filter((n) => !env(n) || /^your_/.test(env(n)));
  if (missing.length) throw new Error(`Missing configuration: ${missing.join(', ')}. Set it in .env or in the GitHub Actions secrets.`);

  const date = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
  const report = buildReport(date, await askAgent());

  if (dryRun) {
    console.log(`Subject: ${report.subject}\n\n${report.text}`);
    return;
  }
  const user = env('GMAIL_USER');
  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass: env('GMAIL_APP_PASSWORD').replace(/\s/g, '') }, // Google shows it in groups of 4
    connectionTimeout: 30000,
    greetingTimeout: 30000,
    socketTimeout: 60000,
  });
  try { await transport.sendMail({ from: user, to: user, ...report }); }
  catch (e) { throw new Error(`Could not send the email: ${e.message}`); }
  console.log('Weekly report sent.');
}

main().catch((e) => {
  console.error(scrub(`Weekly report failed: ${e.message}`)); // message only: the error object can hold the address
  process.exitCode = 1;
});

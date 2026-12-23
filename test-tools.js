// Runs every tool directly (no LLM) with good and bad inputs.
const { runTool } = require('./tools');
const cases = [
  ['lookup_engine', { aircraft: 'Tejas Mk1A' }],
  ['lookup_engine', { aircraft: 'tejas mk 2' }],
  ['lookup_engine', { aircraft: 'Mk3' }],
  ['lookup_engine', {}],
  ['get_kaveri_milestones', {}],
  ['calculate_gap', { current: 73, target: 98 }],
  ['calculate_gap', { current: 'abc', target: 98 }],
  ['calculate_gap', { current: -5, target: 98 }],
  ['calculate_gap', { current: 5, target: 0 }],
  ['search_news', { topic: 'Tejas F404 engine', days: 30 }],
  ['search_news', { topic: '  ' }],
  ['nope', {}],
];
(async () => {
  let bad = 0;
  for (const [name, args] of cases) {
    const r = await runTool(name, args);
    console.log(`\n> ${name}(${JSON.stringify(args)}) -> ok=${r.ok}`);
    console.log(JSON.stringify(r).slice(0, 300));
    if (typeof r.ok !== 'boolean') bad++;
  }
  console.log(bad ? `\n${bad} malformed results` : '\nAll tools returned well-formed {ok} results.');
})();

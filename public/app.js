// Browser side: sends the question, reads the NDJSON stream, renders cards.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const json = (o) => esc(JSON.stringify(o, null, 2));

document.querySelectorAll('.ex').forEach((b) => (b.onclick = () => ($('q').value = b.textContent)));

fetch('/api/tools').then((r) => r.json()).then((ts) => {
  $('tools').innerHTML = ts.map((t) => `<div class="tool" data-tool="${t.name}"><b>${t.name}</b>${esc(t.description)}</div>`).join('');
});

let n = 0;
function card(e) {
  n++;
  const em = document.querySelector('.empty'); if (em) em.remove();
  $('sSteps').textContent = n;
  if (e.type === 'tool_call') { $('sTools').textContent = +$('sTools').textContent + 1; const t = document.querySelector(`[data-tool="${e.name}"]`); if (t) { t.classList.add('hot'); setTimeout(() => t.classList.remove('hot'), 1800); } }
  $('sTime').textContent = (e.elapsed_ms / 1000).toFixed(1) + 's';
  const bad = e.type === 'tool_result' && !e.result.ok;
  const titles = { user: 'User query', thought: 'Model thought', tool_call: 'Tool call: ' + e.name, tool_result: 'Tool result: ' + e.name, final: 'Verdict', error: 'Error' };
  let body;
  if (e.type === 'tool_call') body = `<details open><summary>args</summary><pre>${json(e.args)}</pre></details>`;
  else if (e.type === 'tool_result') body = `<details ${bad ? 'open' : ''}><summary>${bad ? 'error' : 'result'}</summary><pre>${json(e.result)}</pre></details>`;
  else body = `<div class="text">${esc(e.text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^\* /gm, "• ")}</div>`;
  const div = document.createElement('div');
  div.className = `card ${e.type}${bad ? ' bad' : ''}`;
  div.innerHTML = `<h3><span>#${n} ${titles[e.type]}</span><span class="t">${(e.elapsed_ms / 1000).toFixed(1)}s</span></h3>${body}`;
  $('timeline').appendChild(div);
  div.scrollIntoView({ block: 'nearest' });
}

$('ask').onclick = async () => {
  const question = $('q').value.trim();
  if (!question) return;
  $('timeline').innerHTML = ''; n = 0; $('sTools').textContent = 0; $('ask').disabled = true; $('ask').querySelector('.lbl').textContent = 'Agent is thinking…'; $('status').className = 'status run'; $('status').textContent = 'agent running';
  try {
    const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) });
    const reader = res.body.getReader(); const dec = new TextDecoder(); let buf = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n'); buf = lines.pop();
      lines.filter(Boolean).forEach((l) => card(JSON.parse(l)));
    }
  } catch (err) { card({ type: 'error', text: 'Connection failed: ' + err.message, elapsed_ms: 0 }); }
  $('ask').disabled = false; $('ask').querySelector('.lbl').textContent = 'Launch analysis'; $('status').className = 'status'; $('status').textContent = 'complete';
};

// Drifting starfield with faint links (decorative background).
(() => {
  const c = $('bg'), x = c.getContext('2d'); let W, H, P = [];
  const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; P = Array.from({ length: Math.min(90, W / 16) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .4 })); };
  addEventListener('resize', size); size();
  (function tick() {
    x.clearRect(0, 0, W, H);
    P.forEach((p, i) => {
      p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
      x.fillStyle = 'rgba(160,200,255,.7)'; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
      for (let j = i + 1; j < P.length; j++) { const q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 120) { x.strokeStyle = `rgba(109,243,255,${.12 * (1 - d / 120)})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } }
    });
    requestAnimationFrame(tick);
  })();
})();

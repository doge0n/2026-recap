/* all sound is synthesised here; both tunes are old public-domain carols */
{
const $ = i => document.getElementById(i), AC = window.AudioContext || window.webkitAudioContext;
let ctx, out, noise, tune = null, on = true;
try { on = localStorage.getItem('recap-sound') !== 'off' } catch {}
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function tone(f, t, len, vol, type, to) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g); g.connect(to || out); o.start(t); o.stop(t + len + 0.05);
}
function hiss(t, len, vol, freq, kind) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise; f.type = kind || 'bandpass'; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 0.5, len + 0.05);
}
const box = (m, t, vol, to) => { tone(hz(m), t, 1.5, vol, 'sine', to); tone(hz(m) * 2, t, 0.8, vol * 0.35, 'sine', to); tone(hz(m) * 4.02, t, 0.25, vol * 0.18, 'sine', to) };
/* [note, length] in eighths, then one bass note per bar */
const NIGHT = { u: 0.31, bar: 6, up: 0, bass: [48,48,48,48,43,43,48,48,53,53,48,48,53,53,48,48,43,43,48,48,48,43,48,48],
  n: [67,3,69,1,67,2,64,6,67,3,69,1,67,2,64,6,74,4,74,2,71,6,72,4,72,2,67,6,69,4,69,2,72,3,71,1,69,2,67,3,69,1,67,2,64,6,69,4,69,2,72,3,71,1,69,2,67,3,69,1,67,2,64,6,74,4,74,2,77,3,74,1,71,2,72,6,76,6,72,3,67,1,64,2,67,3,65,1,62,2,60,12] };
const WISH = { u: 0.2, bar: 6, up: 2, bass: [43,48,45,50,47,52,48,43],
  n: [62,2,67,2,67,1,69,1,67,1,66,1,64,2,64,2,64,2,69,2,69,1,71,1,69,1,67,1,66,2,62,2,62,2,71,2,71,1,72,1,71,1,69,1,67,2,64,2,62,1,62,1,64,2,69,2,66,2,67,4] };
function stop() { if (!tune) return; clearTimeout(tune.id); const g = tune.g; g.gain.setTargetAtTime(0, ctx.currentTime, 0.15); setTimeout(() => g.disconnect(), 1200); tune = null }
function play(s, wait, vol) {
  if (tune && tune.s === s) return;
  stop();
  const g = ctx.createGain(), me = tune = { s, g, id: 0 };
  g.gain.value = vol; g.connect(out);
  let at = ctx.currentTime + wait, k = 0, pos = 0, start = at;
  const total = s.n.reduce((a, v, i) => a + (i % 2 ? v : 0), 0), plan = [];
  for (let i = 0; i < s.n.length; i += 2) { plan.push([pos, s.n[i] + 12, 0.3]); pos += s.n[i + 1] }
  s.bass.forEach((b, i) => { const p = s.up + i * s.bar; [0, 7, 12].forEach((d, j) => { if (p + j * 2 < total) plan.push([p + j * 2, b + 12 + d, 0.1]) }) });
  plan.sort((a, b) => a[0] - b[0]);
  (function tick() {
    if (tune !== me) return;
    while (start + plan[k][0] * s.u < ctx.currentTime + 0.5) {
      const t = start + plan[k][0] * s.u;
      if (t > ctx.currentTime - 0.05) box(plan[k][1], Math.max(t, ctx.currentTime), plan[k][2], g);
      if (++k === plan.length) { k = 0; start += total * s.u }
    }
    me.id = setTimeout(tick, 120);
  })();
}
const now = () => ctx.currentTime + 0.02;
const fx = {
  tap() { tone(1500, now(), 0.05, 0.05) },
  door() { const t = now(); [0, 0.16, 0.38].forEach((d, i) => { tone(2093, t + d, 0.9, 0.16 - i * 0.04); tone(3136, t + d + 0.02, 0.6, 0.08) }); hiss(t + 0.75, 1.2, 0.12, 500) },
  photo() { const t = now(); hiss(t, 0.04, 0.5, 3500); hiss(t + 0.08, 0.06, 0.35, 1800) },
  print() { const t = now(); hiss(t, 0.05, 0.6, 3500); hiss(t + 0.09, 0.07, 0.4, 1800);
    [[0.1, 0.65], [0.86, 1.51], [1.73, 2.38], [2.6, 3.55]].forEach(([a, b]) => { for (let x = a; x < b; x += 0.05) { hiss(t + x, 0.03, 0.16, 1100); tone(95, t + x, 0.05, 0.07, 'sawtooth') } });
    tone(1568, t + 3.7, 0.9, 0.16); tone(2093, t + 3.85, 1.2, 0.16) },
  sleigh() { const t = now(); for (let i = 0; i < 16; i++) { const a = i % 2 ? 0.6 : 1; hiss(t + i * 0.17, 0.1, 0.12 * a, 7000, 'highpass'); [4200, 5300, 6400].forEach(f => tone(f + Math.random() * 90, t + i * 0.17, 0.16, 0.03 * a)) } },
  bloom() { const t = now(); hiss(t, 0.7, 0.16, 2600); hiss(t + 0.35, 0.5, 0.1, 3800); for (let i = 0; i < 18; i++) tone(hz(74 + [0, 2, 4, 7, 9][i % 5] + 12 * (i / 6 | 0)), t + 0.95 + i * 0.11, 0.5, 0.07) },
  gift() { const t = now(); hiss(t, 0.09, 0.4, 900); [67, 71, 74, 79, 83, 86, 91].forEach((m, i) => box(m, t + 0.12 + i * 0.075, 0.18)) }
};
const seen = id => !$(id).hidden, ready = () => ctx && on;
function music() {
  if (!ready()) return;
  if (seen('bloom')) return play(WISH, 0.2, 0.6);
  if (!seen('last')) { if (!seen('door')) play(NIGHT, 0.3, 0.5) }
  else if ($('last').classList.contains('got')) play(WISH, 1.1, 0.6);
  else stop();
}
function wake() {
  if (!AC || !on) return;
  if (!ctx) {
    ctx = new AC(); out = ctx.createGain(); out.gain.value = 0.55;
    const c = ctx.createDynamicsCompressor(); out.connect(c); c.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state !== 'running') ctx.resume();
}
const label = () => document.querySelectorAll('.snd').forEach(b => { b.textContent = on ? '♪ on' : '♪ off'; b.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on') });
document.addEventListener('click', e => {
  const b = e.target.closest('button,label.b,#gift');
  if (b && b.classList.contains('snd')) {
    on = !on; try { localStorage.setItem('recap-sound', on ? 'on' : 'off') } catch {}
    if (on) { wake(); fx.tap(); music() } else if (ctx) { stop(); ctx.suspend() }
    return label();
  }
  wake(); if (!ready() || !b) return;
  if (b.id === 'go' || b.id === 'enter') { if (!$('door').dataset.rung) { $('door').dataset.rung = 1; fx.door(); setTimeout(() => { delete $('door').dataset.rung }, 2500) } }
  else if (b.id !== 'print' && b.id !== 'gift' && b.id !== 'unwrap') fx.tap();
}, true);
document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume() });
const watch = (el, what, f) => new MutationObserver(f).observe(el, what);
document.querySelectorAll('section').forEach(s => watch(s, { attributes: true, attributeFilter: ['hidden'] }, () => { if (s.id === 'last' && seen('last') && ready() && !$('last').classList.contains('got')) fx.sleigh(); if (s.id === 'bloom' && seen('bloom') && ready()) fx.bloom(); music() }));
watch($('last'), { attributes: true, attributeFilter: ['class'] }, () => { if (ready() && $('last').classList.contains('got')) { fx.gift(); music() } });
watch($('feed'), { attributes: true, attributeFilter: ['class'] }, () => { if (ready() && $('feed').classList.contains('run')) fx.print() });
let had = parseInt($('count').textContent) || 0;
watch($('count'), { childList: true, characterData: true, subtree: true }, () => { const k = parseInt($('count').textContent) || 0; if (k > had && ready() && !seen('door')) fx.photo(); had = k });
const css = document.createElement('style');
css.textContent = '.snd{font-size:14px;min-width:52px;white-space:nowrap}section>.snd{position:absolute;right:4px;bottom:2px;z-index:8}#door,#who,#out,#last,#bloom{position:relative}#booth .snd{margin-left:auto}';
document.head.append(css);
const make = () => { const b = document.createElement('button'); b.type = 'button'; b.className = 'snd'; return b };
if (AC) { ['door', 'who', 'out', 'last', 'bloom'].forEach(i => $(i).append(make())); $('count').before(make()); label() }
}

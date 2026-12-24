/* the last gift: a bouquet that opens flower by flower */
{
const $ = i => document.getElementById(i), P = Math.PI, f1 = n => +n.toFixed(1);
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const polar = (a, d) => f1(Math.cos(a) * d) + ' ' + f1(Math.sin(a) * d);
function rose(r, c) {
  const w = f1(r * 0.032); let s = '';
  [[0.46, 0.56, 5, c[0]], [0.34, 0.47, 5, c[1]], [0.22, 0.38, 4, c[2]], [0.12, 0.27, 3, c[1]]].forEach(([d, q, n, col], k) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n * 360 + k * 40 + rnd() * 14);
      s += '<g transform="rotate(' + f1(a) + ') translate(' + f1(r * d) + ' 0)"><ellipse rx="' + f1(r * q * 0.86) + '" ry="' + f1(r * q * 1.08) + '" fill="' + col + '" stroke="' + c[3] + '" stroke-width="' + w + '"/><path d="M' + f1(r * q * 0.4) + ' ' + f1(-r * q * 0.74) + 'Q' + f1(r * q * 0.92) + ' 0 ' + f1(r * q * 0.4) + ' ' + f1(r * q * 0.74) + '" fill="none" stroke="#ff8a80" stroke-opacity=".28" stroke-width="' + f1(r * 0.05) + '" stroke-linecap="round"/></g>';
    }
  });
  s += '<circle r="' + f1(r * 0.24) + '" fill="' + c[0] + '" stroke="' + c[3] + '" stroke-width="' + w + '"/>';
  let q = 'M0 0'; for (let i = 1; i < 26; i++) q += 'L' + polar(i * 0.5, r * 0.0085 * i);
  return s + '<path d="' + q + '" fill="none" stroke="' + c[3] + '" stroke-width="' + f1(r * 0.045) + '" stroke-linecap="round"/>';
}
function daisy(r, c) {
  let s = '';
  [[1, 20, c[0]], [0.74, 16, c[1]]].forEach(([m, n, col], k) => { for (let i = 0; i < n; i++) s += '<ellipse cx="' + f1(r * m * 0.6) + '" rx="' + f1(r * m * 0.42) + '" ry="' + f1(r * 0.095) + '" fill="' + col + '" stroke="' + c[2] + '" stroke-width=".7" transform="rotate(' + f1(i / n * 360 + k * 9) + ')"/>' });
  return s + '<circle r="' + f1(r * 0.24) + '" fill="#2a0508"/><circle r="' + f1(r * 0.13) + '" fill="#7d1a14"/>';
}
const lily = '<path d="M0 30C-30 14 -34 -22 6 -62C30 -30 34 8 0 30Z" fill="#e8808d"/><path d="M0 30C22 10 28 -24 6 -62C34 -30 38 10 0 30Z" fill="#c94f63"/><path d="M0 26Q2 -16 6 -58" stroke="#f6b3b6" stroke-width="1.500" fill="none"/><path d="M-2 14Q-8 -8 -4 -30" stroke="#7a0f22" stroke-width="7" stroke-linecap="round" fill="none"/>';
const bud = '<path d="M0 16C-13 12 -13 -10 0 -17C13 -10 13 12 0 16Z" fill="#c3161f"/><path d="M0 16C5 8 5 -8 0 -17C13 -10 13 12 0 16Z" fill="#8f0d17"/><path d="M-10 9Q0 24 10 9Q4 14 0 5Q-4 14 -10 9Z" fill="#2f5b41"/>';
const leaf = (x, y, a, l, c) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M0 0C' + l * 0.25 + ' ' + -l * 0.26 + ' ' + l * 0.75 + ' ' + -l * 0.22 + ' ' + l + ' 0C' + l * 0.75 + ' ' + l * 0.22 + ' ' + l * 0.25 + ' ' + l * 0.26 + ' 0 0Z" fill="' + c + '"/><path d="M4 0H' + l * 0.9 + '" stroke="#0a2419" stroke-width="1"/></g>';
const R1 = ['#8d0c16', '#b3121d', '#cf1c26', '#56060d'], R2 = ['#6d0811', '#8d0c16', '#a8131d', '#3d0308'], R3 = ['#b3121d', '#d3202a', '#e63a3c', '#6d0811'];
/* [x, y, art], back to front */
const F = [[128, 112, bud], [160, 84, bud], [292, 104, lily], [112, 172, daisy(33, ['#b3121d', '#d3202a', '#6d0811'])], [202, 118, rose(38, R2)], [250, 150, rose(33, R2)], [306, 184, daisy(34, ['#c3161f', '#e0302f', '#6d0811'])], [152, 158, rose(41, R1)], [330, 236, rose(27, R2)], [214, 190, rose(47, R1)], [276, 226, rose(38, R3)], [106, 232, rose(32, R2)], [160, 236, daisy(33, ['#a30f1a', '#c9222a', '#56060d'])], [222, 262, rose(41, R1)], [288, 284, rose(29, R1)], [160, 290, rose(32, R3)], [122, 276, bud], [214, 320, daisy(25, ['#b3121d', '#d3202a', '#56060d'])]];
const G = ['#1d4a35', '#27573f', '#173c2b', '#35674b'];
let green = '';
[[120, 150, -140, 62], [100, 190, -172, 60], [150, 120, -112, 70], [190, 100, -82, 66], [235, 110, -66, 72], [270, 140, -42, 74], [320, 180, -26, 58], [318, 212, -10, 52], [90, 235, 172, 50], [200, 90, -100, 60], [255, 105, -88, 58], [140, 140, -150, 74], [300, 150, -58, 60]].forEach(([x, y, a, l], i) => { green += leaf(x, y, a, l, G[i % 4]) });
let grass = '';
for (let i = 0; i < 20; i++) { const a = -P * (0.06 + 0.88 * i / 19), l = 165 + rnd() * 38, x = 205 + Math.cos(a) * l * 0.98, y = 225 + Math.sin(a) * l * 0.92; grass += '<path d="M205 245Q' + f1(205 + Math.cos(a) * l * 0.5) + ' ' + f1(225 + Math.sin(a) * l * 0.62) + ' ' + f1(x) + ' ' + f1(y) + '" fill="none" stroke="#4d6b50" stroke-width="1"/><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="2.400" fill="' + (i % 3 ? '#8d0c16' : '#4d6b50') + '"/>' }
const art = '<svg id="bq" viewBox="0 0 410 560" role="img" aria-label="A bouquet of red roses in black paper"><g id="bqa">'
 + '<ellipse cx="208" cy="540" rx="92" ry="9" fill="#17100f22"/>'
 + '<path d="M8 214C58 128 110 84 176 66C250 48 330 84 402 150C384 262 300 392 222 462H190C108 398 40 312 8 214Z" fill="#231d1d"/><path d="M402 150C384 262 300 392 222 462L250 300Z" fill="#171212"/>'
 + '<g>' + grass + green + '</g>'
 + F.map(([x, y, a], i) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + ((i * 47) % 50 - 25) + ')"><g class="fl" style="animation-delay:' + f1(0.9 + (F.length - 1 - i) * 0.11) + 's">' + a + '</g></g>').join('')
 + '<path d="M8 214C52 262 118 306 232 330C250 372 236 424 214 466H192C108 398 40 312 8 214Z" fill="#2f2828"/><path d="M8 214C52 262 118 306 232 330" fill="none" stroke="#5c5050" stroke-width="1.500"/>'
 + '<path d="M402 150C378 232 312 306 176 356C168 396 178 436 196 466H220C300 392 384 262 402 150Z" fill="#1b1515"/><path d="M402 150C378 232 312 306 176 356" fill="none" stroke="#574a4a" stroke-width="1.500"/><path d="M352 262C310 330 256 392 214 446M96 322C130 372 164 412 196 446" fill="none" stroke="#3d3434" stroke-width="1.500"/>'
 + '<path d="M190 462H222C230 492 246 516 262 534Q206 548 152 534C168 516 182 492 190 462Z" fill="#231d1d"/><path d="M206 466V538M196 468L178 534M216 468L236 534" stroke="#3d3434" stroke-width="1.500"/>'
 + '<path d="M214 462C250 486 226 512 262 548M200 462C176 490 190 516 158 552" fill="none" stroke="#d3121c" stroke-width="7" stroke-linecap="round"/><path d="M206 460C178 432 146 440 152 456C158 472 186 472 206 460C226 472 256 472 260 456C264 440 234 432 206 460Z" fill="#d3121c" stroke="#8d0c16" stroke-width="1.500"/><rect x="186" y="452" width="40" height="17" rx="6" fill="#a90b14"/>'
 + '</g></svg>';
const css = document.createElement('style');
css.textContent = '#bloom{position:relative;background:#f3e4cb;color:var(--ink);gap:8px;overflow:hidden}body.pale{background:#f3e4cb}body.pale #snow{display:none}#bloom h2{font-size:clamp(29px,9vw,44px);white-space:nowrap;color:var(--red);animation:bf .8s 3s both}#bq{width:min(96vw,calc(var(--vh)*56),480px);display:block;flex:none;overflow:visible}#bqa{animation:up 1s cubic-bezier(.2,.9,.3,1) both}.fl{transform-box:fill-box;transform-origin:50% 50%;animation:pop .7s cubic-bezier(.2,1.5,.4,1) both}#pet i{position:absolute;top:-24px;width:13px;height:16px;border-radius:80% 10% 70% 40%;background:#b3121d;animation:fallp linear infinite;z-index:7;pointer-events:none}@keyframes up{0%{transform:translateY(620px)}}@keyframes pop{0%{transform:scale(0) rotate(-50deg)}}@keyframes bf{0%{opacity:0;transform:translateY(12px)}}@keyframes fallp{100%{transform:translate(50px,calc(var(--vh)*110)) rotate(520deg)}}#bloom :focus-visible{outline-color:var(--ink)}';
document.head.append(css);
const sec = document.createElement('section'); sec.id = 'bloom'; sec.hidden = true;
sec.innerHTML = '<h2 tabindex="-1" id="fory">MERRY CHRISTMAS</h2><div id="bqbox" style="display:contents"></div><div class="nav"><button id="bback">← back</button></div><div id="pet" aria-hidden="true"></div>';
$('last').after(sec);
const nx = document.createElement('button'); nx.className = 'tag'; nx.id = 'tobloom'; nx.textContent = 'NEXT →'; nx.hidden = true; $('unwrap').after(nx);
let tm; new MutationObserver(() => { clearTimeout(tm); if ($('last').classList.contains('got')) tm = setTimeout(() => { nx.hidden = false }, 2200); else nx.hidden = true }).observe($('last'), { attributes: true, attributeFilter: ['class'] });
const swap = on => { document.body.classList.toggle('pale', on); document.body.classList.toggle('green', !on); sec.hidden = !on; $('last').hidden = on; scrollTo(0, 0) };
nx.onclick = () => {
  $('bqbox').innerHTML = art;
  $('pet').innerHTML = Array.from({ length: 12 }, (_, i) => '<i style="left:' + (i * 31 % 96) + '%;animation-duration:' + (7 + i % 5 * 1.6) + 's;animation-delay:' + (2.6 + i * 0.7) + 's;opacity:' + (0.55 + i % 3 * 0.2) + '"></i>').join('');
  swap(true); $('fory').focus({ preventScroll: true });
};
$('bback').onclick = () => swap(false);
}

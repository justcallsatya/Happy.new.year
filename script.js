'use strict';
const TARGET = Date.UTC(2027, 0, 1);
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
// Optional photos: put files in assets/backgrounds/ and list their paths here, in order.
const PHOTOS = [];
const NOTES = [
  "Every passing day brings us closer to a new beginning. Get ready for a fresh chapter filled with happiness, hope and beautiful memories.",
  "Like a river finding the lake, this year is gently arriving. Carry the good moments with you.",
  "The forest grows quietly, and so have you. Be proud of how far you have come.",
  "Watch the sunset and let go of what felt heavy. Morning has something new for you.",
  "Somewhere beyond the mountains, a bright year is waiting. Keep walking towards it.",
  "Call someone you love today. The best new beginnings are shared.",
  "Tonight the stars are rehearsing. Make a wish and hold on to it."
];
// Calendar arithmetic in UTC, so daylight saving can never shift the count.
function daysLeft(y, m, d) {
  const t = Date.UTC(y, m, d), x = new Date(t);
  if (x.getUTCFullYear() !== y || x.getUTCMonth() !== m || x.getUTCDate() !== d) return null; // e.g. 31 February
  return Math.round((TARGET - t) / 864e5);
}
function noteFor(n) { return n <= 7 ? NOTES[7 - n] || NOTES[0] : NOTES[n % NOTES.length]; }

if (typeof document !== 'undefined') (() => {
const $ = s => document.querySelector(s);
const scene = $('#scene'), fx = $('#fx'), g = scene.getContext('2d'), f = fx.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W, H, seed = 0, current, party = false, parts = [], rockets = [], tick = 0;

/* Nature scenes, painted in code: every seed gives a different landscape. */
function paint() {
  let s = seed * 997 + 13;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const night = seed === 99 || seed % 4 === 3;
  const skies = [['#27496d','#e9a178','#2f6b57'], ['#4a3b78','#ffb56b','#44405f'], ['#3d86a8','#cde9d8','#236048'], ['#050b2a','#27407a','#10273b']];
  const [top, low, land] = skies[night ? 3 : seed % 3];
  const fill = (c) => { g.fillStyle = c; };
  const dot = (x, y, rad, c) => { fill(c); g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); };
  const sky = g.createLinearGradient(0, 0, 0, H * .75); sky.addColorStop(0, top); sky.addColorStop(1, low);
  fill(sky); g.fillRect(0, 0, W, H);
  if (night) for (let i = 0; i < 220; i++) dot(r() * W, r() * H * .6, r() * 1.4, '#fff');
  g.shadowBlur = 50; g.shadowColor = '#ffe9b0'; dot(W * (.15 + r() * .7), H * (night ? .14 : .3), Math.min(W, H) * .06, '#ffefc4'); g.shadowBlur = 0;
  [.52, .62, .72].forEach((base, layer) => {
    g.beginPath(); g.moveTo(0, H);
    for (let x = 0, i = 0; i <= 8; i++, x += W / 8) g.lineTo(x, H * (base - (i % 2 ? r() * .2 : r() * .05) + layer * .03));
    g.lineTo(W, H); fill(land); g.fill();
    fill(`rgba(3,12,24,${layer * .22})`); g.fill();
  });
  const water = g.createLinearGradient(0, H * .76, 0, H); water.addColorStop(0, low); water.addColorStop(1, top);
  fill(water); g.fillRect(0, H * .77, W, H);
  for (let i = 0; i < 90; i++) { fill('#ffffff30'); g.fillRect(r() * W, H * (.78 + r() * .22), 10 + r() * 40, 1); }
  if (seed % 3 === 2) for (let i = 0; i < 60; i++) { fill('#ffffff55'); g.fillRect(W * .7 + r() * 24, H * (.58 + r() * .19), 2, 26); } // waterfall
  for (let i = 0; i < 46; i++) { // pine forest on both shores
    const x = (i % 2 ? r() * .3 : 1 - r() * .3) * W, h = 30 + r() * H * .13, y = H * (.8 + r() * .04);
    fill('#081c1c'); g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - h * .25, y); g.lineTo(x + h * .25, y); g.fill();
  }
  if (night) for (let i = 0; i < 50; i++) dot(r() * W, H * (.73 + r() * .05), 1.8, '#ffd477');
  if (PHOTOS.length) {
    const want = seed, img = new Image();
    img.onload = () => { if (want !== seed) return; const k = Math.max(W / img.width, H / img.height);
      g.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k); };
    img.src = PHOTOS[seed % PHOTOS.length];
  }
}
function resize() { W = scene.width = fx.width = innerWidth; H = scene.height = fx.height = innerHeight; paint(); }
function background(n) { scene.style.opacity = 0; setTimeout(() => { seed = n; paint(); scene.style.opacity = 1; }, 350); }

/* Floating particles, fireworks and confetti */
const COLORS = ['#ffd477', '#ff7ab6', '#7ee8ff', '#b9ff8a', '#c6a4ff'];
const pick = () => COLORS[Math.random() * COLORS.length | 0];
const motes = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), v: .0002 + Math.random() * .0006 }));
function burst(x, y) {
  const c = pick();
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, v = 1 + Math.random() * 3; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 80, c }); }
}
function loop() {
  f.clearRect(0, 0, W, H); tick++;
  f.fillStyle = '#fff6';
  motes.forEach(m => { m.y = (m.y - m.v + 1) % 1; f.fillRect(m.x * W + Math.sin(tick / 60 + m.v * 9e3) * 8, m.y * H, 2.5, 2.5); });
  if (party) {
    if (tick % 35 === 0) rockets.push({ x: W * (.1 + Math.random() * .8), y: H, to: H * (.1 + Math.random() * .35) });
    if (tick % 4 === 0) parts.push({ x: Math.random() * W, y: -10, vx: Math.random() - .5, vy: 1 + Math.random(), life: 600, c: pick(), paper: true });
  }
  rockets = rockets.filter(k => { k.y -= 9; f.fillStyle = '#fff'; f.fillRect(k.x, k.y, 3, 10); if (k.y > k.to) return true; burst(k.x, k.y); return false; });
  parts = parts.filter(p => {
    p.x += p.vx; p.y += p.vy; if (!p.paper) { p.vy += .035; p.vx *= .98; }
    f.globalAlpha = Math.min(1, p.life / 40); f.fillStyle = p.c;
    f.fillRect(p.x, p.y, p.paper ? 7 : 3, p.paper ? 4 + Math.sin(tick / 5 + p.x) * 3 : 3);
    return --p.life > 0 && p.y < H + 20;
  });
  f.globalAlpha = 1; requestAnimationFrame(loop);
}

/* Music: an original tune synthesised live, so there is no licence or missing file to worry about. */
let audio, gain, timer, step = 0, wanted = false;
// Your own song: save it as assets/music/celebration.mp3. Without it, the built-in tune plays.
const song = new Audio('assets/music/celebration.mp3');
song.loop = true; song.preload = 'auto';
let hasSong = true, routed = false;
song.onerror = () => { hasSong = false; syncMusic(); };
const TUNE = [72,76,79,76,81,79,76,0,74,77,81,77,79,77,74,0,76,79,84,79,81,84,79,0,77,76,74,79,72,0,72,0];
const BASS = [48,50,45,43];
function tone(midi, length, type, level) {
  const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime;
  o.type = type; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  v.gain.setValueAtTime(level, t); v.gain.exponentialRampToValueAtTime(.001, t + length);
  o.connect(v).connect(gain); o.start(t); o.stop(t + length);
}
function syncMusic() {
  clearInterval(timer); timer = null;
  const on = wanted && party;
  $('#music').textContent = 'Music: ' + (wanted ? 'ON' : 'OFF'); $('#music').setAttribute('aria-pressed', wanted);
  if (gain) gain.gain.value = on ? $('#volume').value / 100 : 0;
  song.volume = routed ? 1 : $('#volume').value / 100;
  if (on && hasSong) { song.play().catch(() => {}); return; }
  song.pause();
  if (on) timer = setInterval(() => {
    const n = TUNE[step % 32]; if (n) tone(n, .45, 'triangle', .25);
    if (step % 2 === 0) tone(BASS[(step / 8 | 0) % 4] + (step % 4 ? 7 : 0), .4, 'sine', .3);
    step++;
  }, 230);
}
$('#music').onclick = () => {
  if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); gain = audio.createGain(); gain.connect(audio.destination); }
  // On a web server, route the song through the volume control (needed on iPhone).
  if (!routed && location.protocol.startsWith('http')) { audio.createMediaElementSource(song).connect(gain); routed = true; song.volume = 1; }
  audio.resume(); wanted = !wanted; syncMusic();
};
$('#volume').oninput = e => { if (gain && party) gain.gain.value = e.target.value / 100; if (!routed) song.volume = e.target.value / 100; };

/* Date wheels */
const ROW = 48;
function wheel(id, items) {
  const el = $('#' + id); let index = 0;
  items.forEach((text, i) => { const d = document.createElement('div'); d.textContent = text; d.setAttribute('role', 'option'); d.onclick = () => go(i); el.append(d); });
  const mark = () => { [...el.children].forEach((c, i) => c.setAttribute('aria-selected', i === index)); validate(); };
  const go = (i, instant) => { index = Math.max(0, Math.min(items.length - 1, i)); el.scrollTo({ top: index * ROW, behavior: instant || calm ? 'auto' : 'smooth' }); mark(); };
  let settle;
  el.onscroll = () => { clearTimeout(settle); settle = setTimeout(() => { index = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / ROW))); mark(); }, 90); };
  el.onkeydown = e => { const k = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (k) { e.preventDefault(); go(index + k); } };
  return { get value() { return index; }, go };
}
let wd, wm, wy;
function selected() { return [2026 + wy.value, wm.value, wd.value + 1]; }
function validate() {
  if (!wd || !wm || !wy) return;
  const n = daysLeft(...selected());
  $('#error').textContent = n === null ? 'That date does not exist. Choose another day.' : n < 0 ? 'Choose 1 January 2027 or earlier.' : '';
  $('#next').disabled = n === null || n < 0;
}
wd = wheel('day', Array.from({ length: 31 }, (_, i) => i + 1)); wm = wheel('month', MONTHS); wy = wheel('year', [2026, 2027]);

/* Pages */
function show(id) {
  ['pick', 'count', 'final'].forEach(v => $('#' + v).hidden = v !== id);
  party = id === 'final'; if (!party) { parts = []; rockets = []; }
  syncMusic(); scrollTo(0, 0);
}
function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function celebrate() {
  parts = []; rockets = []; step = 0; song.currentTime = 0; show('final'); seed = 99; paint();
  restart(scene, 'cinema'); restart($('#final'), 'view');
  [.2, .5, .8].forEach(x => burst(W * x, H * .25));
}
function countdown(t) {
  current = t; const d = new Date(t);
  const n = daysLeft(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  if (n === 0) return celebrate();
  show('count'); background(n);
  $('#date').textContent = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  $('#num').textContent = n; $('#num').classList.toggle('long', n > 99);
  $('#label').textContent = n === 1 ? 'Day To Go!' : 'Days To Go!';
  $('#note').textContent = noteFor(n);
  restart($('#num'), 'num'); restart($('#count'), 'view');
}
function home() {
  show('pick'); background(0);
  const now = new Date(); // the visitor's local date
  let [y, m, d] = [now.getFullYear(), now.getMonth(), now.getDate()];
  if (!(daysLeft(y, m, d) >= 0 && y >= 2026)) [y, m, d] = [2026, 11, 25];
  requestAnimationFrame(() => { wd.go(d - 1, true); wm.go(m, true); wy.go(y - 2026, true); });
}
$('#next').onclick = () => { // read the wheels directly, even mid-scroll
  const [y, m, d] = [2026 + Math.round($('#year').scrollTop / ROW), Math.round($('#month').scrollTop / ROW), Math.round($('#day').scrollTop / ROW) + 1];
  if (daysLeft(y, m, d) >= 0) countdown(Date.UTC(y, m, d)); else validate();
};
$('#forward').onclick = () => countdown(current + 864e5);
$('#replay').onclick = celebrate;
document.querySelectorAll('.home').forEach(b => b.onclick = home);
addEventListener('resize', resize);
resize(); home(); loop();
})();
if (typeof module !== 'undefined') module.exports = { daysLeft, noteFor };

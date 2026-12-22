// ---- Edit these to match your files ----
const PHOTOS = ['assets/bg1.jpg','assets/bg2.jpg','assets/bg3.jpg','assets/final.jpg']; // LAST = New Year screen
const SONG = {src:'assets/music.mp3', title:'Our Song'};                 // all pages
const PARTY_SONG = {src:'assets/celebration.mp3', title:'Our New Year Song'}; // 1 January only

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const NEW_YEAR = Date.UTC(2027,0,1), FIRST = Date.UTC(2026,0,1);

const SPECIAL = {
 22:"Ten days left, and every one of them is a little gift. I hope we open each slowly, together.",
 23:"The year is softening into its last pages. I am so glad your name is written all over mine.",
 24:"Tonight the world glows a little warmer, and so does my heart when I think of you.",
 25:"Every passing day brings us closer to a beautiful new beginning. May these last few days of the year bring happiness, unforgettable memories, and endless reasons to smile.",
 26:"Time is moving forward, and a beautiful new beginning is getting closer. Let's make every remaining moment special.",
 27:"Five days to gather the little things: your laugh, your voice, the way an ordinary hour feels with you in it.",
 28:"Before this year goes, thank you for the moments that made it worth remembering.",
 29:"Three days, like three words I never tire of saying: I love you.",
 30:"Almost there. Whatever this year took or gave, I would still choose to walk into the next one with you.",
 31:"One last sunset, one last night. When the clock turns, I want my first thought of the year to be you."
};
const OPEN = ["Some days are quiet, yet they still carry us forward.","A new page is waiting for us.","Today is one more reason to hold you close.","The calendar turns gently, one leaf at a time.","Somewhere ahead, midnight is waiting.","This day belongs to our story too.","Little by little, tomorrow finds us.","The stars are keeping count with us.","Every sunrise is a small promise.","Love makes even waiting feel warm.","Here is a moment worth keeping.","The best chapters begin softly.","Hope has a way of growing daily.","My favourite thought today is you.","Time is carrying us somewhere lovely.","There is still magic left in this year.","A heartbeat closer, and then another.","Let today be kind to us.","Even ordinary days can shine.","We are nearer than we were yesterday."];
const CLOSE = ["May it bring you a reason to smile.","Let's fill it with something we'll remember.","I'm grateful to spend it thinking of you.","May your heart feel light tonight.","Let's save a little joy from it.","I hope it treats you as sweetly as you deserve.","Whatever it holds, I'm on your side.","May it leave us closer than before.","Let's not rush past the beautiful parts.","I'd choose you again today.","May something wonderful surprise you.","Keep a warm thought of us with you.","The best is still unfolding.","Here's to us, exactly as we are.","May peace find you before the day ends.","Let's make one small memory.","I'm saving my brightest wishes for you.","May love be the loudest thing in it.","Our new beginning is on its way."];

// ---- Date logic (UTC avoids daylight-saving errors) ----
const daysIn = (y,m) => new Date(Date.UTC(y,m,0)).getUTCDate();
function info(y,m,d){
  const t = Date.UTC(y,m-1,d);
  if (d > daysIn(y,m) || t < FIRST || t > NEW_YEAR) return null;
  const left = (NEW_YEAR - t) / 864e5;
  if (!left) return {left, title:'🎉 HAPPY NEW YEAR 2027 🎉', note:'May this new year bring beautiful memories, happiness, new beginnings, and countless reasons to smile. ❤️'};
  const i = left - 1; // unique opening/closing pair for every day
  return {left, title:`Only ${left} ${left===1?'Day':'Days'} To Go ❤️`,
    note:(y===2026 && m===12 && SPECIAL[d]) || `${OPEN[i%20]} ${CLOSE[i%19]}`};
}

if (typeof document !== 'undefined') {
const $ = id => document.getElementById(id);
const wheels = {d:$('d'), m:$('m'), y:$('y')};
const value = {d:1, m:1, y:2026};
const lists = {d:Array.from({length:31},(_,i)=>i+1), m:MONTHS, y:[2026,2027]};

function select(k, index, scroll){
  const el = wheels[k];
  index = Math.max(0, Math.min(index, el.children.length-1));
  value[k] = k==='y' ? lists.y[index] : index+1;
  [...el.children].forEach((c,i)=>{c.classList.toggle('sel', i===index); c.setAttribute('aria-selected', i===index);});
  if (scroll) el.scrollTo({top:index*44, behavior:scroll});
  validate();
}
function validate(){
  const {y,m,d} = value;
  const max = daysIn(y,m);
  [...wheels.d.children].forEach((c,i)=>c.style.visibility = i<max ? '' : 'hidden');
  if (d > max) return select('d', max-1, 'smooth');
  const ok = info(y,m,d);
  $('set').disabled = !ok;
  $('chosen').textContent = ok ? `${d} ${MONTHS[m-1]} ${y}` : 'Pick a date up to 1 January 2027';
}
for (const k in wheels){
  const el = wheels[k];
  lists[k].forEach((text,i)=>{
    const item = document.createElement('div');
    item.textContent = text; item.setAttribute('role','option');
    item.onclick = () => select(k,i,'smooth');
    el.append(item);
  });
  let timer;
  el.onscroll = () => { clearTimeout(timer); timer = setTimeout(()=>select(k, Math.round(el.scrollTop/44)), 90); };
  el.onkeydown = e => {
    const step = {ArrowUp:-1, ArrowDown:1}[e.key];
    if (step){ e.preventDefault(); select(k, Math.round(el.scrollTop/44)+step, 'auto'); }
  };
}
const now = new Date();
const start = info(now.getFullYear(), now.getMonth()+1, now.getDate()) ? now : new Date(2026,11,25);
select('y', lists.y.indexOf(start.getFullYear()), 'auto');
select('m', start.getMonth(), 'auto');
select('d', start.getDate()-1, 'auto');

// ---- Backgrounds: only photos that load are used ----
const layers = document.querySelectorAll('.bg');
let good = [], n = 0, top = 0, finale = false;
function show(src){
  top = 1-top;
  layers[top].style.backgroundImage = src ? `url("${src}")` : '';
  layers[top].classList.add('on'); layers[1-top].classList.remove('on');
}
show();
const loaded = Promise.all(PHOTOS.map(src => new Promise(done=>{
  const img = new Image(); img.onload = ()=>done(src); img.onerror = ()=>done(null); img.src = src;
}))).then(all => {
  good = all.slice(0,-1).filter(Boolean);
  if (!finale && good.length) show(good[0]);
  return all[all.length-1];
});
setInterval(()=>{ if (!finale && good.length>1) show(good[++n % good.length]); }, 7000);

$('set').onclick = () => {
  const r = info(value.y, value.m, value.d);
  if (!r) return;
  $('title').textContent = r.title; $('note').textContent = r.note;
  $('pick').hidden = true; $('result').hidden = false;
  if (!r.left){
    finale = true; document.body.classList.add('finale');
    loaded.then(src => { if (finale) show(src); });
    celebrate();
    playSong(PARTY_SONG, true);
  }
};
$('back').onclick = () => {
  finale = false; document.body.classList.remove('finale');
  $('result').hidden = true; $('pick').hidden = false;
  show(good[n % good.length]);
  if (audio.getAttribute('src') !== SONG.src) playSong(SONG, !audio.paused);
  for (const k in wheels) select(k, k==='y' ? lists.y.indexOf(value.y) : value[k]-1, 'auto');
};

// ---- Music ----
const audio = $('audio');
let song = SONG;
const noSong = () => $('song').textContent = 'Add ' + song.src;
function playSong(next, start){
  song = next; $('song').textContent = song.title;
  audio.src = song.src; // same player, so phones keep permission to play
  if (start) tryPlay(); else audio.onpause();
}
$('song').textContent = song.title;
audio.onerror = noSong; if (audio.error) noSong();
const tryPlay = () => audio.play().catch(()=>{});
const events = ['click','touchend','keydown'];
function first(e){
  if (e.target.closest && e.target.closest('.player')) return;
  audio.play().then(stopFirst).catch(()=>{});
}
const stopFirst = () => events.forEach(n=>removeEventListener(n,first));
events.forEach(n=>addEventListener(n,first));
$('play').onclick = () => { stopFirst(); audio.paused ? tryPlay() : audio.pause(); };
$('mute').onclick = () => {
  audio.muted = !audio.muted;
  $('mute').textContent = audio.muted ? '🔇' : '🔊';
  $('mute').setAttribute('aria-label', audio.muted ? 'Unmute' : 'Mute');
};
audio.onplay = audio.onpause = () => {
  $('play').textContent = audio.paused ? '▶' : '⏸';
  $('play').setAttribute('aria-label', audio.paused ? 'Play' : 'Pause');
  document.querySelector('.player').classList.toggle('playing', !audio.paused);
};

// ---- Fireworks, gold confetti, glowing particles ----
const canvas = $('fx'), c = canvas.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W, H, parts = [], frame = 0;
function size(){
  const r = Math.min(devicePixelRatio||1, 2);
  W = innerWidth; H = innerHeight; canvas.width = W*r; canvas.height = H*r; c.setTransform(r,0,0,r,0,0);
}
addEventListener('resize', size); size();
function burst(x = W*(.1+Math.random()*.8), y = H*(.08+Math.random()*.45)){
  const color = ['#f6cf7a','#f27fb2','#a98bf5','#8fe3ff'][Math.random()*4|0];
  for (let i=0;i<60;i++){
    const a = i/60*Math.PI*2, s = 1+Math.random()*3.5;
    parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.035,life:80,color,r:2.2});
  }
}
function celebrate(){ if (!calm) for (let i=0;i<5;i++) setTimeout(()=>finale && burst(), i*220); }
addEventListener('click', e => { if (finale && !calm && !e.target.closest('button')) burst(e.clientX, e.clientY); });
(function draw(){
  requestAnimationFrame(draw); frame++;
  if (calm) return;
  c.clearRect(0,0,W,H);
  if (frame%14===0) parts.push({x:Math.random()*W,y:H+5,vx:0,vy:-.5,g:0,life:300,color:'#f6cf7a88',r:1.8});
  if (finale){
    if (frame%40===0) burst();
    if (frame%3===0) parts.push({x:Math.random()*W,y:-10,vx:Math.random()-.5,vy:1+Math.random()*2,g:0,life:600,color:'#f6cf7a',r:4,flat:true});
  }
  parts = parts.filter(p => --p.life>0 && p.y<H+20);
  for (const p of parts){
    p.vy += p.g; p.x += p.vx; p.y += p.vy;
    c.globalAlpha = Math.min(1,p.life/40); c.fillStyle = p.color;
    if (p.flat) c.fillRect(p.x, p.y, p.r*2, p.r*2*Math.abs(Math.sin((p.life+p.x)/12)));
    else { c.beginPath(); c.arc(p.x,p.y,p.r,0,7); c.fill(); }
  }
})();
}
if (typeof module !== 'undefined') module.exports = {info, daysIn};

(() => {
  const $ = s => document.querySelector(s);
  const pages = [...document.querySelectorAll('.page')];
  const bgm = $('#bgm'), mb = $('#music'), hearts = $('#hearts'), party = $('#party');
  const yes = $('#yes'), no = $('#no'), hint = $('#hint');
  let cur = 0, noCount = 0, started = false, celebrating = false;
  const rand = (a, b) => a + Math.random() * (b - a);

  function go(i) { pages[cur].classList.remove('active'); cur = i; pages[i].classList.add('active'); }
  function icon() { mb.textContent = bgm.paused ? '🔇' : '🔊'; mb.setAttribute('aria-pressed', String(!bgm.paused)); }
  function play() { bgm.volume = 0.5; const p = bgm.play(); if (p) p.then(icon).catch(icon); }
  mb.addEventListener('click', () => { started = true; bgm.paused ? play() : bgm.pause(); icon(); });

  function heart(layer = hearts, big = false) {
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = ['💫    💫', '💞   💞', '🥰    🥰', '💗    💗'][Math.random() * 4 | 0];
    h.style.cssText = `left:${rand(0, 95)}vw;font-size:${rand(16, big ? 44 : 30)}px;animation-duration:${rand(5, 10) * (big ? 0.35 : 1)}s;--dx:${rand(-40, 40)}px;--r:${rand(-30, 30)}deg`;
    layer.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }
  setInterval(() => heart(), 800);

  const colors = ['#ff4d6d', '#ff85a1', '#ff1f5a', '#ffb3c6', '#ffffff', '#e0245e', '#ff7eb3', '#ffd166'];
  function balloon() {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.cssText = `left:${rand(2, 92)}vw;--c:${colors[Math.random() * colors.length | 0]};--dx:${rand(-60, 60)}px;--r:${rand(-15, 15)}deg;animation-duration:${rand(2.4, 3.2)}s`;
    party.appendChild(b);
    b.addEventListener('animationend', () => b.remove());
  }

  document.querySelectorAll('.next').forEach(b => b.addEventListener('click', () => {
    if (!started) { started = true; play(); } // music starts only after the first tap
    go(cur + 1);
  }));

  const msgs = ['Are you sure? 🥺', 'Think again… 💭', '🥰🥰🥰🥰🥰🥰', 'Look, YES is bigger now 😄', "😍🥰😍🥰😍❤️❤️❤️💓💞💕", 'Almost there… 💗'];
  no.addEventListener('click', () => {
    if (celebrating) return;
    noCount++;
    no.style.setProperty('--s', Math.max(0.75, 1 - noCount * 0.06));   // shrinks, but stays easy to tap
    yes.style.setProperty('--s', Math.min(1.5, 1 + noCount * 0.07));
    hint.textContent = msgs[(noCount - 1) % msgs.length];
    no.classList.remove('shake'); void no.offsetWidth; no.classList.add('shake');
    no.addEventListener('animationend', () => no.classList.remove('shake'), { once: true });
    for (let i = 0; i < 3; i++) heart(party);
  });

  yes.addEventListener('click', () => {
    if (celebrating) return;
    celebrating = true;
    const t = setInterval(() => { balloon(); balloon(); heart(party, true); heart(party, true); }, 120);
    setTimeout(() => {               // exactly 3 seconds of celebration
      clearInterval(t);
      party.classList.add('fade');
      go(3);
      setTimeout(() => party.replaceChildren(), 1000);
    }, 3000);
  });
})();

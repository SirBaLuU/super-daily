/* Super Daily – Zusatzschicht (24.11.2026, Cowork): Links zu Super Rare und Rare Med, NEU-Abzeichen und Animationen auf der ganzen Seite.
   Läuft nach app.js, verändert keine Spiellogik. Bei "Bewegung reduzieren" werden alle Animationen abgeschaltet. */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `
@keyframes sdIn{from{opacity:0;transform:translateY(18px) scale(.97)}}
@keyframes sdFade{from{opacity:0;transform:translateY(10px)}}
@keyframes sdShine{0%{transform:translateX(-120%) skewX(-18deg)}60%,100%{transform:translateX(260%) skewX(-18deg)}}
@keyframes sdRip{to{transform:scale(3.2);opacity:0}}
@keyframes sdNew{0%,100%{transform:rotate(-3deg) scale(1)}50%{transform:rotate(3deg) scale(1.08)}}
@keyframes sdGlow{50%{box-shadow:0 0 0 0 transparent,0 18px 40px -16px var(--gc)}}
.sd-anim .hbc,.sd-anim .hb-hero,.sd-anim .hb-sec .hb-h,.sd-anim .mc,.sd-anim .qz-big,.sd-anim .qz-event{animation:sdIn .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--sd-i,0) * 45ms)}
.sd-show{animation:sdFade .4s cubic-bezier(.2,.8,.2,1) both}
.hb-hero::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,transparent,rgb(255 255 255 / .10),transparent);animation:sdShine 6s ease-in-out 1.2s infinite;pointer-events:none;z-index:1}
.hbc[data-ext] .hbc-new{animation:sdNew 2.4s ease-in-out infinite}
.sd-rip{position:absolute;border-radius:50%;width:44px;height:44px;margin:-22px 0 0 -22px;background:currentColor;opacity:.22;pointer-events:none;animation:sdRip .55s ease-out forwards;z-index:5}
button:active:not(:disabled){transition:transform .08s}
.sd-cf{position:fixed;inset:0;pointer-events:none;z-index:9999}
/* 25.11.: Hub-Feinschliff – nur transform/opacity, Tokens der Seite */
@keyframes sdKen{from{transform:scale(1)}to{transform:scale(1.07) translate(-1%,-1%)}}
.hb-art img{transform-origin:60% 40%;animation:sdKen 22s ease-in-out infinite alternate}
#landing .hbc-t small{white-space:normal;text-overflow:clip;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}
.hb-h .btn{min-height:36px;padding:0 14px;font-size:13px;border-radius:999px}
.hb-pair .hb-h{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.hb-jump button{transition:background-color .2s,color .2s,border-color .2s,transform .15s}
.hb-jump button:active{transform:scale(.96)}
.hb-jump button[aria-current="true"]{background:var(--fg);color:var(--panel);border-color:var(--fg)}
.hb-rc b{transition:transform .2s cubic-bezier(.2,.8,.2,1)}
.hb-rc:hover b,.hb-rc:focus-visible b{transform:translateY(-3px) scale(1.06)}
.hb-rc:focus-visible{outline:3px solid var(--fg);outline-offset:3px;border-radius:14px}
html.sd-rv .sd-wait{opacity:0;transform:translateY(24px)}
html.sd-rv .sd-in{opacity:1;transform:none;transition:opacity .6s cubic-bezier(.2,.8,.2,1),transform .6s cubic-bezier(.2,.8,.2,1)}
@media (max-width:700px){.hb-row{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}
 .hb-row.sd-end{-webkit-mask-image:none;mask-image:none}}
@media (prefers-reduced-motion:reduce){.hb-art img{animation:none}html.sd-rv .sd-wait{opacity:1;transform:none}.hb-rc b,.hb-jump button{transition:none}}
@media (prefers-reduced-motion:reduce){.sd-anim *,.sd-show,.hb-hero::after,.hbc[data-ext] .hbc-new{animation:none!important}}`;
  const st = document.createElement('style'); st.id = 'sd-plus-css'; st.textContent = css; document.head.appendChild(st);

  // Klick auf Karten mit data-ext öffnet das eigenständige Spiel (super-rare/, rare-med/)
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-ext]'); if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.href = new URL(a.getAttribute('data-ext'), document.baseURI).href;
  }, true);

  // NEU-Abzeichen auf den neuen Karten
  const badge = root => root.querySelectorAll('.hbc[data-ext]').forEach(c => { if (!c.querySelector('.hbc-new')) { const s = document.createElement('span'); s.className = 'hbc-new'; s.textContent = (document.documentElement.lang || 'de').startsWith('de') ? 'NEU' : 'NEW'; c.appendChild(s); } });

  // Gestaffeltes Einblenden, wenn die Startseite oder eine Spielansicht neu erscheint (nicht bei jedem Klick)
  let lastAnim = 0;
  const stagger = root => {
    if (RM) return; const now = Date.now(); if (now - lastAnim < 1200) return; lastAnim = now;
    const els = root.querySelectorAll('.hbc,.hb-hero,.hb-sec .hb-h,.mc,.qz-big,.qz-event');
    els.forEach((el, i) => el.style.setProperty('--sd-i', Math.min(i, 16)));
    root.classList.remove('sd-anim'); void root.offsetWidth; root.classList.add('sd-anim');
    setTimeout(() => root.classList.remove('sd-anim'), 1600);
  };
  const land = document.getElementById('landing');
  if (land) {
    new MutationObserver(() => { badge(land); if (!land.hidden) stagger(land); }).observe(land, { childList: true });
    new MutationObserver(() => { if (!land.hidden) { lastAnim = 0; stagger(land); } }).observe(land, { attributes: true, attributeFilter: ['hidden'] });
    badge(land);
  }

  // 25.11.: Abschnitte weich einblenden, aktiver Bereich in der Sprungleiste, Wisch-Hinweis am Handy
  const IO = 'IntersectionObserver' in window;
  let ioRv = null, spyBtns = [], spyLock = 0, spyRaf = 0;
  const mark = k => spyBtns.forEach(b => b.setAttribute('aria-current', String(b.dataset.hbj === k)));
  const spy = () => {
    spyRaf = 0; if (!spyBtns.length || Date.now() < spyLock || !land || land.hidden) return;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    let k = null;
    for (const b of spyBtns) { const s = document.getElementById('hb-' + b.dataset.hbj); if (!s) continue; const t = s.getBoundingClientRect().top; if (t < innerHeight * (atEnd ? 0.9 : 0.35)) k = b.dataset.hbj; }
    mark(k);
  };
  addEventListener('scroll', () => { if (!spyRaf) spyRaf = requestAnimationFrame(spy); }, { passive: true });
  document.addEventListener('click', e => { const j = e.target.closest && e.target.closest('[data-hbj]'); if (j) { mark(j.dataset.hbj); spyLock = Date.now() + 1200; } });
  const enhance = () => {
    if (!land || land.hidden || !IO) return;
    ioRv && ioRv.disconnect();
    if (!RM) {
      document.documentElement.classList.add('sd-rv');
      ioRv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('sd-in'); e.target.classList.remove('sd-wait'); ioRv.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
      land.querySelectorAll('.hb-sec,.hb-round').forEach(s => { if (s.classList.contains('sd-in')) return; if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('sd-wait'); ioRv.observe(s); } });
      setTimeout(() => land.querySelectorAll('.sd-wait').forEach(s => { s.classList.add('sd-in'); s.classList.remove('sd-wait'); }), 6000); // Sicherheitsnetz
    }
    spyBtns = [...land.querySelectorAll('.hb-jump [data-hbj]')]; spy();
    land.querySelectorAll('.hb-row').forEach(r => { const f = () => r.classList.toggle('sd-end', r.scrollLeft + r.clientWidth >= r.scrollWidth - 4); f(); r.addEventListener('scroll', f, { passive: true }); });
  };
  if (land) { new MutationObserver(() => requestAnimationFrame(enhance)).observe(land, { childList: true }); enhance(); }
  // Spielbereiche blenden beim Öffnen weich ein
  document.querySelectorAll('section.wdv,section.quizv,#board').forEach(sec => new MutationObserver(() => {
    if (RM || sec.hidden) return; sec.classList.remove('sd-show'); void sec.offsetWidth; sec.classList.add('sd-show');
  }).observe(sec, { attributes: true, attributeFilter: ['hidden'] }));
  const quiz = document.getElementById('quiz'); if (quiz) new MutationObserver(() => { if (!quiz.hidden) stagger(quiz); }).observe(quiz, { childList: true });

  // Ripple an der Klickstelle
  document.addEventListener('pointerdown', e => {
    if (RM) return; const b = e.target.closest('.hbc,.hb-play,.btn,.qz-big,.mc,.hn'); if (!b) return;
    const cs = getComputedStyle(b); if (cs.position === 'static') b.style.position = 'relative'; if (cs.overflow !== 'hidden') b.style.overflow = 'hidden';
    const r = b.getBoundingClientRect(), d = document.createElement('span'); d.className = 'sd-rip';
    d.style.left = (e.clientX - r.left) + 'px'; d.style.top = (e.clientY - r.top) + 'px'; b.appendChild(d); setTimeout(() => d.remove(), 600);
  }, { passive: true });

  // Konfetti, sobald irgendwo ein Sieg-Toast oder ein „✓ heute“ neu erscheint
  window.sdConfetti = (n = 110) => { if (RM) return; const c = document.createElement('canvas'); c.className = 'sd-cf'; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
    const x = c.getContext('2d'), col = ['#ffd166','#4ade80','#60a5fa','#f472b6','#a78bfa'], P = Array.from({length:n}, () => ({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*15,vy:-Math.random()*13-4,r:Math.random()*6+3,c:col[Math.random()*5|0],a:Math.random()*6}));
    let f = 0; (function tk(){ x.clearRect(0,0,c.width,c.height); P.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); x.restore(); }); if (++f < 110) requestAnimationFrame(tk); else c.remove(); })(); };
  const toast = document.getElementById('toast');
  if (toast) new MutationObserver(() => { if (!toast.hidden && /gelöst|geschafft|richtig!|gewonnen|solved|won/i.test(toast.textContent || '')) sdConfetti(90); }).observe(toast, { attributes: true, attributeFilter: ['hidden'], childList: true, characterData: true, subtree: true });
})();

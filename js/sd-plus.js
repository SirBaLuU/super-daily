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
.sd-show{animation:sdFade .4s cubic-bezier(.2,.8,.2,1) backwards}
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
/* 30.11.: Grundlayout Startseite – mehr Luft, größere Überschriften (Produktseiten-Stil), keine Einzelkarte in der letzten Reihe */
#landing .hb-sec{margin-top:clamp(28px,4vw,56px)}
#landing .hb-h{font-size:clamp(22px,2.1vw,30px);letter-spacing:-.02em;line-height:1.15;margin-bottom:14px}
#landing .hb-h small,#landing .hb-h span{letter-spacing:0}
#landing .hbc{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
@media (hover:hover){#landing .hbc:hover{box-shadow:0 22px 44px -22px rgb(0 0 0 / .45)}}
@media (min-width:1200px){#hb-rate .hb-row.rate{grid-template-columns:repeat(7,minmax(0,1fr))}#hb-rate .hb-row.rate>.hbc:first-child{grid-column:span 2}#hb-rate .hb-row.rate>.hbc:first-child .hbc-art{aspect-ratio:auto;height:var(--sd-arth,100px)}#hb-rate .hb-row.rate>.hbc:first-child .hbc-art img{width:100%;height:100%;object-fit:cover;aspect-ratio:auto}}
/* 30.11. (Redesign): 3D-Spiele als eigene große Bühne, „Mit Freunden“ darunter in zwei breiten Karten */
#landing .hb-pair{display:flex;flex-direction:column;gap:0}
#landing .hb-pair>#hb-3d{order:1}#landing .hb-pair>#hb-fr{order:2}#landing .hb-pair>.hb-sec{width:100%;max-width:none;min-width:0;flex:none}#landing .hb-pair .hb-row{width:100%}
@media (min-width:900px){#landing #hb-3d .hb-row{grid-template-columns:repeat(4,minmax(0,1fr))}#landing #hb-3d .hbc-n{font-size:20px}
 #landing #hb-fr .hb-row{grid-template-columns:repeat(2,minmax(0,1fr))}#landing #hb-fr .hbc{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);align-items:stretch;min-height:190px}#landing #hb-fr .hbc-art{height:100%;aspect-ratio:auto}#landing #hb-fr .hbc-art img{height:100%;object-fit:cover}#landing #hb-fr .hbc-t{align-self:center;padding:20px 22px}#landing #hb-fr .hbc-n{font-size:24px}#landing #hb-fr .hbc-t small{font-size:16px}}
/* 30.11.: Nebenknöpfe in Fenstern erben die Schriftfarbe des Fensters ("Link kopieren" war hell auf hell) */
#modal .btn:not(.primary){color:inherit;border:1px solid color-mix(in srgb,currentColor 18%,transparent)}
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
  // 30.11.: Karten neigen sich leicht zur Maus (nur Maus/Trackpad, nur mit Bewegung) + Lichtreflex; Titelbild bewegt sich beim Scrollen langsamer (Tiefenwirkung)
  if (!RM && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const st2 = document.createElement('style'); st2.textContent = `.hbc{transform-style:preserve-3d;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}.hbc.sd-tilt{transition:transform .08s linear}.hbc .sd-glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgb(255 255 255 / .18),transparent 55%);opacity:0;transition:opacity .3s;z-index:2}.hbc.sd-tilt .sd-glare{opacity:1}`; document.head.appendChild(st2);
    let cur = null;
    document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('.hbc'); if (cur && cur !== c) { cur.classList.remove('sd-tilt'); cur.style.transform = ''; cur = null; } if (!c) return; cur = c;
      if (!c.querySelector('.sd-glare')) { const g = document.createElement('i'); g.className = 'sd-glare'; if (getComputedStyle(c).position === 'static') c.style.position = 'relative'; c.appendChild(g); }
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; c.classList.add('sd-tilt');
      c.style.transform = `perspective(700px) rotateX(${((.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - .5) * 9).toFixed(2)}deg) translateY(-2px)`; c.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (py * 100).toFixed(1) + '%'); }, { passive: true });
    document.addEventListener('pointerleave', () => { if (cur) { cur.classList.remove('sd-tilt'); cur.style.transform = ''; cur = null; } }, true);
  }
  if (!RM) { let tk = 0; addEventListener('scroll', () => { if (tk) return; tk = requestAnimationFrame(() => { tk = 0; const a = document.querySelector('.hb-art'); if (!a) return; const r = a.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; a.style.setProperty('--sd-par', (Math.max(-60, Math.min(60, -r.top * .12))).toFixed(1) + 'px'); }); }, { passive: true });
    const st3 = document.createElement('style'); st3.textContent = '.hb-art{overflow:hidden}.hb-art img{translate:0 var(--sd-par,0px)}'; document.head.appendChild(st3); }
  { const fit = () => { const r = document.querySelector('#hb-rate .hb-row.rate'); if (!r) return; const o = r.children[1] && r.children[1].querySelector('.hbc-art'); if (o) r.style.setProperty('--sd-arth', o.getBoundingClientRect().height + 'px'); }; addEventListener('resize', fit); setTimeout(fit, 400); setInterval(fit, 2000); }
  // 30.11.: App-Aufbau am Handy – untere Tab-Leiste wie native Apps (Start, Spiele, Freunde, Profil, Einstellungen); nutzt die vorhandenen Knöpfe der Seite
  {
    const I = { home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>', games: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>', fr: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><circle cx="17" cy="9.5" r="2.6"/><path d="M16.5 14.6c2.6.2 4.4 1.9 5 4.9"/>', pf: '<circle cx="12" cy="8.5" r="4"/><path d="M4 21c.8-4.4 4-6.5 8-6.5s7.2 2.1 8 6.5"/>', set: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>' };
    const T = [['home', 'Start'], ['games', 'Spiele'], ['fr', 'Freunde'], ['pf', 'Profil'], ['set', 'Mehr']];
    const st4 = document.createElement('style'); st4.textContent = `.sd-tab{display:none}
@media (max-width:760px){.sd-tab{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;display:grid;grid-template-columns:repeat(5,1fr);height:62px;padding:0 4px;border-radius:22px;background:color-mix(in srgb,var(--panel,#fff) 74%,transparent);-webkit-backdrop-filter:saturate(1.8) blur(18px);backdrop-filter:saturate(1.8) blur(18px);box-shadow:0 12px 32px -14px rgb(0 0 0 / .45),inset 0 0 0 1px color-mix(in srgb,var(--fg,#000) 10%,transparent);transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .25s}
 .sd-tab.sd-off{transform:translateY(130%);opacity:0;pointer-events:none}
 .sd-tab button{appearance:none;border:0;background:none;display:grid;place-items:center;align-content:center;gap:3px;font:600 11px/1.1 inherit;color:color-mix(in srgb,var(--fg,#111) 62%,transparent);cursor:pointer;border-radius:16px;min-height:48px;margin:7px 0;-webkit-tap-highlight-color:transparent}
 .sd-tab button svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}
 .sd-tab button[aria-current="page"]{color:var(--fg,#111)}
 .sd-tab button[aria-current="page"] svg{transform:translateY(-1px) scale(1.08)}
 .sd-tab button:active svg{transform:scale(.88)}
 .sd-tab button:focus-visible{outline:2px solid var(--fg,#111);outline-offset:-2px}
 body.sd-hastab{padding-bottom:calc(86px + env(safe-area-inset-bottom))}
 body.sd-hastab .toast{bottom:calc(92px + env(safe-area-inset-bottom))!important}
 header.top .side #pfbtn,header.top .side #menubtn{display:none}
 body.sd-hastab.sd-tabaway{padding-bottom:env(safe-area-inset-bottom)}
 body.sd-tabaway header.top .side #menubtn{display:revert}}
@media (max-width:760px) and (prefers-reduced-motion:reduce){.sd-tab,.sd-tab button svg{transition:none}}`; document.head.appendChild(st4);
    const nav = document.createElement('nav'); nav.className = 'sd-tab'; nav.setAttribute('aria-label', 'Hauptnavigation');
    nav.innerHTML = T.map(([k, n]) => `<button type="button" data-tab="${k}"${k === 'fr' ? ' data-sf="open"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span>${n}</span></button>`).join('');
    document.body.appendChild(nav); document.body.classList.add('sd-hastab');
    const hub = () => document.querySelector('.hb'), onHub = () => { const h = hub(); return !!(h && h.offsetParent); };
    const toHub = then => { if (onHub()) return then && then(); const a = document.getElementById('homelink'); if (a) a.click(); setTimeout(() => then && then(), 350); };
    const vib = ms => { const v = document.getElementById('vibbtn'); if (v && v.getAttribute('aria-pressed') === 'true' && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} };   // kurzes spürbares Feedback (nur wenn „Vibration an“), Video „How I Make Apps FEEL 10x Better“
    nav.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.tab; vib(k === 'home' || k === 'games' ? 6 : 12);
      if (k === 'home') toHub(() => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }));
      else if (k === 'games') toHub(() => { const s = document.getElementById('hb-rate'); if (s) s.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); });
      else if (k === 'pf') setTimeout(() => { const x = document.getElementById('pfbtn'); if (x) x.click(); });   // nach dem Klick-Ende, sonst schließt der „Außenklick“ das Fenster sofort wieder
      else if (k === 'set') setTimeout(() => { const x = document.getElementById('menubtn'); if (x) x.click(); });   // nach dem Klick-Ende, sonst schließt der „Außenklick“ das Fenster sofort wieder
      mark(); });
    const mark = () => { let cur = 'home'; if (onHub()) { const s = document.getElementById('hb-rate'); if (s && s.getBoundingClientRect().top < innerHeight * .45) cur = 'games'; } else cur = 'games';
      nav.querySelectorAll('button').forEach(b => { if (b.dataset.tab === cur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); };
    // im 3D-Spiel und während der Texteingabe ausblenden (Tastatur am Handy)
    const vis = () => { const big = [...document.querySelectorAll('canvas:not(.sd-cf)')].some(c => { const r = c.getBoundingClientRect(); return r.width * r.height > innerWidth * innerHeight * .5 && getComputedStyle(c).visibility !== 'hidden'; });
      const typing = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && document.activeElement.type !== 'range';
      const dlg = [...document.querySelectorAll('[aria-modal="true"], dialog[open]')].some(d => !d.hidden && d.getClientRects().length > 0);
      const ing = document.documentElement.classList.contains('sd-ingame');   // im Daily keine Leiste: erst fertig spielen oder übers Menü zurück
      nav.classList.toggle('sd-off', big || typing || dlg || ing); document.body.classList.toggle('sd-tabaway', ing); };
    new MutationObserver(() => vis()).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['hidden', 'open', 'class'] });
    addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true }); document.addEventListener('focusin', vis); document.addEventListener('focusout', () => setTimeout(vis, 50)); setInterval(() => { vis(); mark(); }, 800); mark();
  }
  // 30.11.: eigene Illustration statt leerer Freundesliste (zwei Spielfiguren, eine winkt) – Video „How I Make Apps FEEL 10x Better“: leere Zustände mit Persönlichkeit
  {
    const svg = `<svg class="sd-empty" viewBox="0 0 220 120" aria-hidden="true"><defs><linearGradient id="sdg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f7dff"/><stop offset="1" stop-color="#5b48e8"/></linearGradient><linearGradient id="sdg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fe3ea"/><stop offset="1" stop-color="#1fb3c2"/></linearGradient></defs>
<ellipse cx="110" cy="110" rx="86" ry="7" fill="currentColor" opacity=".08"/>
<g class="sd-e1"><rect x="40" y="38" width="58" height="64" rx="22" fill="url(#sdg1)"/><circle cx="60" cy="64" r="5" fill="#fff"/><circle cx="80" cy="64" r="5" fill="#fff"/><circle cx="61" cy="65" r="2.4" fill="#1b1340"/><circle cx="81" cy="65" r="2.4" fill="#1b1340"/><path d="M61 80q9 7 18 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path class="sd-wave" d="M40 64q-14-6-12-22" stroke="#7d6bff" stroke-width="9" fill="none" stroke-linecap="round"/></g>
<g class="sd-e2"><rect x="122" y="46" width="54" height="56" rx="20" fill="url(#sdg2)" opacity=".55" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="5 5"/><text x="149" y="83" text-anchor="middle" font-size="28" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">?</text></g>
<path d="M104 70h12" stroke="currentColor" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/></svg>`;
    const st5 = document.createElement('style'); st5.textContent = `.sd-empty{display:block;width:min(220px,70%);height:auto;margin:6px auto 2px;color:var(--fg,#111)}
@keyframes sdBob{50%{transform:translateY(-4px)}}@keyframes sdWave{0%,60%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(10deg)}}
.sd-empty .sd-e1{animation:sdBob 3.2s ease-in-out infinite;transform-box:fill-box}.sd-empty .sd-e2{animation:sdBob 3.2s ease-in-out 1.6s infinite;transform-box:fill-box}
.sd-empty .sd-wave{transform-origin:40px 64px;transform-box:view-box;animation:sdWave 2.4s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.sd-empty *{animation:none!important}}`; document.head.appendChild(st5);
    const fill = () => document.querySelectorAll('.sf-list > p.note:only-child').forEach(p => { if (p.previousElementSibling && p.previousElementSibling.classList.contains('sd-empty')) return; p.insertAdjacentHTML('beforebegin', svg); p.style.textAlign = 'center'; });
    new MutationObserver(fill).observe(document.body, { childList: true, subtree: true }); fill();
  }
  // 30.11.: „Weiterspielen“ – die Startseite wächst mit: zuletzt geöffnetes Spiel als erste Karte (Video „The Art of Game UI“: Menü passt sich dem Fortschritt an)
  {
    const K = 'sd:last', get = () => { try { return JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return null; } };
    document.addEventListener('click', e => { const c = e.target.closest && e.target.closest('.hbc[data-game], .hbc[data-ext]'); if (!c || c.closest('.sd-cont')) return; const n = c.querySelector('.hbc-n'), im = c.querySelector('.hbc-im');
      try { localStorage.setItem(K, JSON.stringify({ g: c.dataset.game || '', x: c.dataset.ext || '', n: n ? n.textContent : '', i: im ? im.getAttribute('src') : '', t: Date.now() })); } catch (err) {} }, true);
    const st6 = document.createElement('style'); st6.textContent = `.sd-cont{display:flex;align-items:center;gap:14px;margin:0 0 14px;padding:10px 12px;border-radius:18px;background:color-mix(in srgb,var(--panel,#fff) 80%,transparent);box-shadow:0 10px 26px -18px rgb(0 0 0 / .5),inset 0 0 0 1px color-mix(in srgb,var(--fg,#000) 8%,transparent);cursor:pointer;border:0;width:100%;text-align:left;color:var(--fg,#111);font:inherit}
.sd-cont img{width:64px;height:40px;object-fit:cover;border-radius:10px;flex:none}.sd-cont small{display:block;font-size:12px;opacity:.7;letter-spacing:.04em;text-transform:uppercase}.sd-cont b{font-size:16px}.sd-cont i{margin-left:auto;font-style:normal;font-weight:700;padding:8px 14px;border-radius:999px;background:var(--fg,#111);color:var(--panel,#fff)}`; document.head.appendChild(st6);
    const put = () => { const hb = document.querySelector('.hb'), L = get(); if (!hb || !L || !L.n || hb.querySelector('.sd-cont') || Date.now() - L.t > 14 * 864e5) return; const src = document.querySelector(L.g ? `.hbc[data-game="${CSS.escape(L.g)}"]` : `.hbc[data-ext="${CSS.escape(L.x)}"]`); if (!src) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-cont'; b.innerHTML = `${L.i ? `<img src="${L.i.replace(/"/g, '')}" alt="">` : ''}<span><small>Weiterspielen</small><b></b></span><i>Los</i>`; b.querySelector('b').textContent = L.n; b.onclick = () => src.click(); hb.prepend(b); };
    new MutationObserver(put).observe(document.body, { childList: true, subtree: true }); put();
  }
  // 30.11.: Im Daily aufgeräumt – Spiel-Umschalter ausgeblendet; weiter nach dem Lösen über den Ergebnis-Knopf oder über Start/Logo, keine Profil-Werbung im Spiel
  {
    { const stK = document.createElement('style'); stK.textContent = '.hb-tag,.hb-l{text-transform:none!important;letter-spacing:0!important}@media (hover:hover) and (prefers-reduced-motion:no-preference){html .hbc .hbc-art img.hbc-im{transition:transform .6s cubic-bezier(.2,.7,.2,1)}html .hbc:hover .hbc-art img.hbc-im{transform:scale(1.16) translate(-3%,-2%);transition:transform 6s cubic-bezier(.15,.6,.2,1)}}.glbl{font-family:inherit!important;font-size:13px!important;font-weight:600;letter-spacing:0!important;text-transform:none!important}html:root #board table.grid[data-n2w] td .cl{text-transform:none!important;letter-spacing:0!important;font-size:10px!important}html:root #board table.grid td.many .w2v:has(.kjs){max-height:none;display:block;-webkit-line-clamp:unset;line-clamp:none;overflow:visible}html:root #board table.grid td .kjs{display:flex;flex-wrap:wrap;justify-content:center;gap:2px}@media (max-width:560px){html:root #board table.grid td .kj{width:21px;height:21px;padding:0;margin:0;display:grid;place-items:center}html:root #board table.grid td .kj b{width:19px;height:19px;font-size:11px}}'; document.head.appendChild(stK); } // Ratespiele mobil: Spaltennamen lesbar (keine Großbuchstaben), Chakra-Zeichen alle sichtbar
    const st7 = document.createElement('style'); st7.textContent = 'html.sd-ingame nav#games{display:none!important}html.sd-ingame .pfban{display:none!important}html.sd-ingame .today .tl,html.sd-ingame .today .tmsg{display:none!important}html.sd-ingame .today{padding-top:14px;padding-bottom:14px}html.sd-ingame .foot{background:rgb(10 12 24 / .78)!important;color:#e8edf4!important;border:1px solid rgb(255 255 255 / .12)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}html.sd-ingame .foot a,html.sd-ingame .foot button{color:#e8edf4!important}html.sd-ingame .foot button{background:transparent!important;border-color:rgb(255 255 255 / .35)!important}html.sd-ingame #landing{display:flex;flex-direction:column}html.sd-ingame #landing>.logo{order:1}html.sd-ingame #landing>.ghead{order:2}html.sd-ingame #landing>.today{order:3;margin-top:4px;margin-bottom:22px}html.sd-ingame #landing>.modecards{order:4}html.sd-ingame #landing>.pfban{order:5}'; document.head.appendChild(st7);
    const vis = e => !!(e && e.getClientRects().length);
    const upd = () => { const hub = document.querySelector('.hb'); document.documentElement.classList.toggle('sd-ingame', !vis(hub) && vis(document.querySelector('.wrap'))); };   // nach dem Lösen führt der Ergebnis-Knopf „Nächstes Spiel“ weiter, sonst Start/Logo
    new MutationObserver(upd).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] }); upd();
  }
  // 30.11. (Redesign): echte Bilder statt Buchstaben-Platzhaltern – Titelbild des Spiels des Tages, Cover in Tagesrunde und „Als Nächstes“; Kopfzeile deckt Text darunter ab
  {
    const st9 = document.createElement('style'); st9.textContent = `
header.top{-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4)}header.top:has(.pop:not([hidden])){-webkit-backdrop-filter:none;backdrop-filter:none}
.hb-hero.sd-img .hb-art{position:absolute;inset:0;z-index:0;overflow:hidden;border-radius:inherit}
.hb-hero.sd-img .hb-art>*:not(.sd-hero-im){display:none}
.hb-hero.sd-img .sd-hero-im{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 30%}
.hb-hero.sd-img .hb-art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgb(10 12 24 / .94) 0%,rgb(10 12 24 / .72) 38%,rgb(10 12 24 / .15) 70%,rgb(10 12 24 / 0) 100%),linear-gradient(0deg,rgb(10 12 24 / .55),rgb(10 12 24 / 0) 45%)}
.hb-hero.sd-img .hb-hc{position:relative;z-index:1}
.hb-hero.sd-img .h1d{display:none}
.hb-rc b.sd-th{position:relative;overflow:visible;color:transparent}
.hb-rc b.sd-th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:12px;z-index:0}
@media (min-width:900px){.hb-round .hb-rl{display:grid;grid-template-columns:repeat(auto-fill,minmax(68px,1fr));justify-items:center;row-gap:10px;overflow:visible}}
.hb-rl .hb-rc span{white-space:normal;text-align:center;text-overflow:clip;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;min-height:2.3em}
.hb-rc:not(.ok) b.sd-th img{filter:grayscale(.65) brightness(.82);transition:filter .25s ease-out}
.hb-rc:hover b.sd-th img,.hb-rc:focus-visible b.sd-th img{filter:none}
.hb-rc.ok b::after{z-index:1;animation:sdStamp .45s cubic-bezier(.2,1.6,.4,1) .2s backwards}
@keyframes sdStamp{from{transform:scale(0) rotate(-30deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.hb-rc.ok b::after{animation:none}.hb-rc b.sd-th img{transition:none}}
.hn .gi.sd-th,.sugc .gi.sd-th{position:relative;overflow:hidden;color:transparent}
.hn .gi.sd-th b,.sugc .gi.sd-th b{opacity:0}
.hn .gi.sd-th img,.sugc .gi.sd-th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
@media (max-width:700px){.hb-hero.sd-img .hb-art::after{background:linear-gradient(0deg,rgb(10 12 24 / .95) 0%,rgb(10 12 24 / .7) 45%,rgb(10 12 24 / .1) 80%)}}`; document.head.appendChild(st9);
    const ALIAS = { 'daily quiz': 'quiz arena', 'tagesquiz': 'quiz arena' };
    // Spielseiten haben keine Startseiten-Karten: feste Zuordnung Name → Cover (Pfad relativ zu sd-plus.js)
    const ST = { 'quintix': 'wordle', 'size it up': 'size', 'reborder': 'reborder', 'weltpin': 'weltpin', 'abtaucher': 'abtaucher', 'flaggix': 'flaggix', 'kronix': 'kronix', 'größenduell': 'gduell', 'size duel': 'gduell', 'rechnix': 'rechnix', 'super rare': 'superrare', 'rare med': 'raremed', 'quiz-arena': 'quiz', 'quiz arena': 'quiz', 'tagesquiz': 'quiz', 'daily quiz': 'quiz', 'live-raum': 'live', 'kicker-kreuz': 'kreuz', 'arena': 'arena', 'turbo-ball': 'turbo', 'lanes': 'lanes', 'urzeit-insel': 'wild', 'bleach': 'c-bleach', 'pokémon': 'c-pokemon', 'league of legends': 'c-lol', 'rainbow six siege': 'c-r6', 'naruto': 'c-naruto', 'one piece': 'c-onepiece', 'dragon ball': 'c-dragonball', 'valorant': 'c-valorant', 'clash royale': 'c-clashroyale', 'fortnite': 'c-fortnite', 'boostle': 'c-boostle', 'boostle pro': 'c-boostlepro', 'kicker-dle': 'kicker', 'footballdle': 'kicker' };
    const ME = [...document.scripts].find(x => /sd-plus\.js/.test(x.src)), BASE = ME ? new URL('../img/covers/', ME.src).href : 'img/covers/';
    const map = () => { const m = {}; document.querySelectorAll('.hbc').forEach(c => { const n = c.querySelector('.hbc-n'), im = c.querySelector('.hbc-im'); if (n && im && im.getAttribute('src')) m[n.textContent.trim().toLowerCase()] = im.getAttribute('src'); }); Object.entries(ALIAS).forEach(([k, v]) => { if (m[v] && !m[k]) m[k] = m[v]; }); Object.entries(ST).forEach(([k, v]) => { if (!m[k]) m[k] = BASE + v + '-480.webp'; }); return m; };
    const thumb = (host, src) => { if (!host || host.querySelector('img.sd-t')) return; const i = document.createElement('img'); i.className = 'sd-t'; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.src = src; host.classList.add('sd-th'); host.appendChild(i); };
    const run = () => { const M = map(); if (!Object.keys(M).length) return;
      const hero = document.querySelector('.hb-hero'), ti = hero && hero.querySelector('.hb-ti'), art = hero && hero.querySelector('.hb-art');
      if (hero && ti && art) { const src = M[ti.textContent.trim().toLowerCase()]; const cur = art.querySelector('.sd-hero-im');
        if (src && (!cur || cur.getAttribute('src') !== src)) { if (cur) cur.remove(); const i = document.createElement('img'); i.className = 'sd-hero-im'; i.alt = ''; i.decoding = 'async'; i.src = src.replace(/(c-[a-z0-9]+)(-480)?\.webp$/, '$1-l.webp'); /* Titelbild in voller Breite (960 px) */ art.appendChild(i); hero.classList.add('sd-img'); } }
      document.querySelectorAll('.hb-rc').forEach(r => { const src = M[(r.getAttribute('title') || '').trim().toLowerCase()]; if (src) thumb(r.querySelector('b'), src); });
      document.querySelectorAll('.sugc').forEach(r => { const n = r.querySelector('.st > b'); const src = n && M[n.textContent.trim().toLowerCase()]; if (src) thumb(r.querySelector('.gi'), src); });
      document.querySelectorAll('.hn').forEach(r => { const n = r.querySelector('span:not(.gi) > b'); const src = n && M[n.textContent.trim().toLowerCase()]; if (src) thumb(r.querySelector('.gi'), src); });
    };
    new MutationObserver(() => requestAnimationFrame(run)).observe(document.body, { childList: true, subtree: true }); run();
  }
  // 30.11.: im Einstellungen-Menü ein Knopf „Zur Startseite“ (im Daily gibt es am Handy keine Tab-Leiste)
  {
    const add = () => { const r = document.querySelector('#menupop .mlinks'), h = document.getElementById('homelink'); if (!r || !h || r.querySelector('.sd-home')) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'cbbtn sd-home'; b.textContent = h.getAttribute('title') || 'Zur Startseite';
      b.addEventListener('click', () => { const x = document.querySelector('#menupop .fx2x'); if (x) x.click(); h.click(); }); r.prepend(b); };
    new MutationObserver(add).observe(document.body, { childList: true, subtree: true }); add();
  }
  // 30.11. Mittag: eigene Farbwelt „Arcade“ für die Startseite (Pflaume, Glut-Orange, Säure-Grün, harte Versatzschatten, Bungee-Überschriften; Schrift lokal, OFL)
  { const stA = document.createElement('style'); stA.id = 'sd-arcade'; stA.textContent = `@font-face{font-family:"Bungee";font-style:normal;font-weight:400;font-display:swap;src:url(fonts/bungee-latin-400-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Bungee";font-style:normal;font-weight:400;font-display:swap;src:url(fonts/bungee-latin-ext-400-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
html.hub-on{--a-bg:#170d1f;--a-bg2:#21142c;--a-bg3:#2c1c3a;--a-ink:#f4eef7;--a-muted:#bfb1cb;--a-edge:#f4eef7;--a-line:#47345a;--a-ember:#ff6b2c;--a-on:#170d1f;--a-acid:#d6f54c;--a-shadow:#d6f54c;--a-disp:"Bungee","Archivo Black",Impact,sans-serif}
html.hub-on[data-ui="hell"]{--a-bg:#f5eee3;--a-bg2:#fffaf1;--a-bg3:#efe4d3;--a-ink:#1c1023;--a-muted:#584862;--a-edge:#1c1023;--a-line:#d6c7b2;--a-ember:#ff6b2c;--a-on:#1c1023;--a-acid:#c6ea3a;--a-shadow:#1c1023}
html.hub-on:root[class] body{background:var(--a-bg)!important;background-image:none!important;color:var(--a-ink)}html.hub-on:root[class] body::after{display:none!important}html.hub-on:root[class]{background:var(--a-bg)!important}
html.hub-on header.top{background:var(--a-bg2)!important;border:2px solid var(--a-edge)!important;border-radius:6px!important;box-shadow:4px 4px 0 var(--a-shadow)!important}
html.hub-on[data-ui="hell"] header.top{background:#21142c!important;border-color:#1c1023!important;box-shadow:4px 4px 0 #ff6b2c!important}
html.hub-on .hbc>*:not(.hbc-art){background:transparent!important}
html.hub-on #landing>p,html.hub-on .landing>p{color:var(--a-muted)}
html.hub-on .hb-hero{border:2px solid var(--a-edge)!important;border-radius:6px!important;box-shadow:8px 8px 0 var(--a-shadow)!important}
html.hub-on .hb-ti{font-family:var(--a-disp)!important;font-weight:400!important;letter-spacing:0!important;line-height:1.02!important;text-shadow:-2px 0 0 #ff3b6b,2px 0 0 #39d0ff;overflow-wrap:break-word;min-width:0}
html.hub-on .hb-tag{background:var(--a-acid)!important;color:#170d1f!important;border:2px solid #170d1f;border-radius:3px!important;box-shadow:none!important}
html.hub-on .hb-play{background:var(--a-ember)!important;color:#170d1f!important;border:2px solid #170d1f!important;border-radius:4px!important;box-shadow:5px 5px 0 var(--a-acid)!important;font-weight:900;transition:transform .12s ease-out,box-shadow .12s ease-out!important}
html.hub-on .hb-alt{background:rgb(23 13 31 / .72)!important;color:#f4eef7!important;border:2px solid #f4eef7!important;border-radius:4px!important;transition:transform .12s ease-out!important}
@media (hover:hover){html.hub-on .hb-play:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 var(--a-acid)!important}html.hub-on .hb-alt:hover{transform:translate(-2px,-2px)}}
html.hub-on .hb-play:active{transform:translate(3px,3px);box-shadow:2px 2px 0 var(--a-acid)!important}
html.hub-on .hb-today,html.hub-on .hb-round,html.hub-on .foot{background:var(--a-bg2)!important;border:2px solid var(--a-edge)!important;border-radius:6px!important;box-shadow:none!important;color:var(--a-ink)!important}
html.hub-on .hb-today h2,html.hub-on .hb-today h3,html.hub-on .hb-rh b{font-family:var(--a-disp);font-weight:400;letter-spacing:0;color:var(--a-ink)!important}
html.hub-on .hb-l,html.hub-on .hb-rh span{color:var(--a-muted)!important}
html.hub-on .hn{background:var(--a-bg3)!important;border:0!important;border-radius:4px!important;color:var(--a-ink)!important}
html.hub-on .hn b{color:var(--a-ink)!important}html.hub-on .hn small{color:var(--a-muted)!important}
@media (hover:hover){html.hub-on .hn:hover{background:var(--a-ember)!important;color:#170d1f!important}html.hub-on .hn:hover b,html.hub-on .hn:hover small{color:#170d1f!important}}
html.hub-on .hb-rb{background:var(--a-bg3)!important}html.hub-on .hb-rb i{background:var(--a-ember)!important}
html.hub-on .hb-rc span{color:var(--a-muted)!important}
html.hub-on .hb-rc b{border-radius:6px!important}html.hub-on .hb-rc b.sd-th img{border-radius:4px}
html.hub-on .hb-jump button{background:var(--a-bg2)!important;color:var(--a-ink)!important;border:2px solid var(--a-edge)!important;border-radius:4px!important;font-weight:800;box-shadow:none!important}
@media (hover:hover){html.hub-on .hb-jump button:hover{background:var(--a-ember)!important;color:#170d1f!important}}
html.hub-on .hb-h{font-family:var(--a-disp)!important;font-weight:400!important;letter-spacing:0!important;color:var(--a-ink)!important;font-size:clamp(26px,3.2vw,42px)!important;line-height:1.05}
html.hub-on .hb-h small{font-family:inherit;font-family:Figtree,system-ui,sans-serif;font-size:14px;font-weight:600;color:var(--a-muted)!important;letter-spacing:0}
html.hub-on .hbc{background:var(--a-bg2)!important;border:2px solid var(--a-edge)!important;border-radius:6px!important;box-shadow:none!important;transform:none!important;transition:transform .12s ease-out,box-shadow .12s ease-out!important}
html.hub-on .hbc .hbc-art{border-bottom:2px solid var(--a-edge)}
html.hub-on .hbc .sd-glare{display:none!important}
html.hub-on .hbc-n{color:var(--a-ink)!important;font-weight:900!important}
html.hub-on .hbc-n~*,html.hub-on .hbc small{color:var(--a-muted)!important}
@media (hover:hover){html.hub-on .hbc:hover{transform:translate(-3px,-3px)!important;box-shadow:6px 6px 0 var(--a-acid)!important}html.hub-on[data-ui="hell"] .hbc:hover{box-shadow:6px 6px 0 var(--a-ember)!important}}
html.hub-on .hbc:focus-visible,html.hub-on .hb-jump button:focus-visible,html.hub-on .hn:focus-visible,html.hub-on .hb-play:focus-visible,html.hub-on .hb-alt:focus-visible{outline:3px solid var(--a-acid)!important;outline-offset:3px}
html.hub-on[data-ui="hell"] .hbc:focus-visible,html.hub-on[data-ui="hell"] .hb-jump button:focus-visible,html.hub-on[data-ui="hell"] .hn:focus-visible{outline-color:var(--a-ember)!important}
@media (prefers-reduced-motion:reduce){html.hub-on .hbc,html.hub-on .hb-play,html.hub-on .hb-alt{transition:none!important}html.hub-on .hbc:hover,html.hub-on .hb-play:hover,html.hub-on .hb-alt:hover{transform:none!important}}`; document.head.appendChild(stA); }
  // 30.11.: Abtaucher – Lichtnetz (Kaustik) unter der Wasseroberfläche, wie Sonnenlicht im echten Meer
  { const stC = document.createElement('style'); stC.textContent = `.abt-water::before,.abt-water::after{content:"";position:absolute;left:-10%;right:-10%;top:0;height:calc(220 * var(--ppm,3px));pointer-events:none;-webkit-mask:linear-gradient(180deg,#000 0,rgb(0 0 0 / .6) 40%,transparent);mask:linear-gradient(180deg,#000 0,rgb(0 0 0 / .6) 40%,transparent);mix-blend-mode:screen;opacity:.7}
.abt-water::before{background-image:radial-gradient(ellipse 46px 16px at 30% 40%,rgb(255 255 255 / .55),transparent 70%),radial-gradient(ellipse 30px 12px at 75% 70%,rgb(255 255 255 / .5),transparent 70%),radial-gradient(ellipse 22px 30px at 55% 15%,rgb(255 255 255 / .35),transparent 70%);background-size:190px 120px;animation:sdCau 9s ease-in-out infinite alternate}
.abt-water::after{background-image:radial-gradient(ellipse 38px 14px at 60% 30%,rgb(255 255 255 / .45),transparent 70%),radial-gradient(ellipse 26px 20px at 15% 80%,rgb(255 255 255 / .4),transparent 70%);background-size:150px 95px;animation:sdCau2 7s ease-in-out infinite alternate}
@keyframes sdCau{to{transform:translate(48px,10px) skewX(-6deg)}}@keyframes sdCau2{to{transform:translate(-40px,-6px) skewX(5deg)}}
@media (prefers-reduced-motion:reduce){.abt-water::before,.abt-water::after{animation:none}}`; document.head.appendChild(stC); }
  // 30.11.: Startseite – Countdown bis zu den neuen Rätseln (Mitternacht, Ortszeit), wie bei NYT Games / Wordle
  {
    const W = { de: ['Neue Rätsel in', 'h', 'min'], en: ['New puzzles in', 'h', 'min'], es: ['Nuevos retos en', 'h', 'min'], bks: ['Nove zagonetke za', 'h', 'min'], zh: ['新谜题还有', '小时', '分钟'], ja: ['次のパズルまで', '時間', '分'] };
    const st = document.createElement('style'); st.textContent = '.sd-cd{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-size:13px;font-weight:600;opacity:.85}.sd-cd svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2}.sd-cd b{font-variant-numeric:tabular-nums}'; document.head.appendChild(st);
    const txt = () => { const l = (document.documentElement.lang || 'de').slice(0, 3).replace(/-.*/, ''), w = W[l] || W[l.slice(0, 2)] || W.en, n = new Date(), m = new Date(n); m.setHours(24, 0, 0, 0); const d = Math.max(0, m - n), h = Math.floor(d / 36e5), mi = Math.floor(d % 36e5 / 6e4); return `${w[0]} <b>${h} ${w[1]} ${String(mi).padStart(2, '0')} ${w[2]}</b>`; };
    const put = () => { const hc = document.querySelector('.hb-hero .hb-hc'); if (!hc) return; let c = hc.querySelector('.sd-cd'); if (!c) { c = document.createElement('span'); c.className = 'sd-cd'; hc.appendChild(c); } const t = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg><span>' + txt() + '</span>'; if (c.dataset.t !== t) { c.dataset.t = t; c.innerHTML = t; } };   /* Vergleich über data-t: innerHTML wird vom Browser umformatiert, sonst Endlosschleife mit dem Observer */
    new MutationObserver(() => requestAnimationFrame(put)).observe(document.body, { childList: true, subtree: true }); put(); setInterval(put, 30000);
  }
  // 30.11.: Kartenraster ohne Einzelkarte in der letzten Reihe (Tablet/kleiner Desktop): fehlende Plätze füllen, indem die ersten Karten doppelt breit werden
  {
    const st = document.createElement('style'); st.textContent = '#landing .hb-row.sd-fillrow{grid-auto-flow:dense}#landing .hb-row>.sd-fill{grid-column:span 2}#landing .hb-row>.sd-fill .hbc-art{aspect-ratio:auto;height:var(--sd-ah,auto)}#landing .hb-row>.sd-fill .hbc-art img{width:100%;height:100%;object-fit:cover}'; document.head.appendChild(st);
    const span = c => { const m = /span (\d+)/.exec(getComputedStyle(c).gridColumnStart + ' ' + getComputedStyle(c).gridColumnEnd); return m ? +m[1] : 1; };
    const fit = () => document.querySelectorAll('#landing .hb-row').forEach(g => {
      const cs = getComputedStyle(g), items = [...g.children].filter(c => c.offsetParent !== null), n = cs.gridTemplateColumns.split(' ').length;
      let want = [];
      if (cs.display === 'grid' && n >= 2 && n !== items.length) {
        const base = items.filter(c => !c.classList.contains('sd-fill')), used = base.reduce((a, c) => a + span(c), 0) + items.filter(c => c.classList.contains('sd-fill')).length, need = (n - used % n) % n;
        const free = items.filter(c => c.classList.contains('sd-fill') || span(c) === 1); if (need && free.length >= need) want = free.slice(0, need);
      }
      const has = items.filter(c => c.classList.contains('sd-fill'));
      const ref = items.find(c => !want.includes(c)), art = ref && ref.querySelector('.hbc-art'), ah = art ? Math.round(art.getBoundingClientRect().height) + 'px' : '';
      if (ah && g.style.getPropertyValue('--sd-ah') !== ah) g.style.setProperty('--sd-ah', ah);
      if (has.length === want.length && has.every((c, k) => c === want[k])) return;   // nichts ändern → keine Endlosschleife
      has.forEach(c => c.classList.remove('sd-fill')); want.forEach(c => c.classList.add('sd-fill')); g.classList.toggle('sd-fillrow', want.length > 0);
    });
    let t; const later = () => { clearTimeout(t); t = setTimeout(fit, 120); };
    addEventListener('resize', later); setInterval(fit, 1500); later();
  }
  // 30.11.: Jahresrückblick „Dein Super-Daily-Jahr" (wie NYT „Year in Games") – nur aus den Spielständen im Browser, nichts wird verschickt
  {
    const NM = { bleach: 'Bleach', pokemon: 'Pokémon', lol: 'League of Legends', r6: 'Rainbow Six Siege', naruto: 'Naruto', onepiece: 'One Piece', dragonball: 'Dragon Ball', valorant: 'Valorant', clashroyale: 'Clash Royale', fortnite: 'Fortnite', football: 'Kicker-dle', boostle: 'Boostle', boostlepro: 'Boostle Pro' };
    const MON = ['Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    const FORCE = /[?&]jahr\b/.test(location.search) || location.hash === '#jahr', now = new Date(), Y = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();   // im Jänner: Rückblick aufs Vorjahr
    const season = () => { const m = now.getMonth(), d = now.getDate(); return (m === 11) || (m === 0 && d <= 31) || FORCE; };
    const read = () => { try { return JSON.parse(localStorage.getItem('dle-arena:v3') || 'null'); } catch (e) { return null; } };
    const calc = st => {
      if (!st) return null; const p = st.prog || {}, hist = p.hist || {}, y = String(Y);
      const days = Object.keys(hist).filter(d => d.startsWith(y) && hist[d] > 0).sort();
      if (!days.length) return null;
      const solved = days.reduce((a, d) => a + hist[d], 0), months = Array(12).fill(0); days.forEach(d => months[+d.slice(5, 7) - 1] += hist[d]);
      const per = {}; let one = 0;
      Object.entries(st.days || {}).forEach(([k, v]) => { const d = k.slice(-10); if (v && v.won && d.startsWith(y)) { const g = k.split(':')[0]; per[g] = (per[g] || 0) + 1; if (v.guesses && v.guesses.length === 1) one++; } });
      const top = Object.entries(per).sort((a, b) => b[1] - a[1])[0];
      let best = 0, run = 0, prev = null; days.forEach(d => { const t = Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)); run = prev !== null && t - prev === 864e5 ? run + 1 : 1; best = Math.max(best, run); prev = t; });
      const bestMonth = months.indexOf(Math.max(...months));
      return { days: days.length, solved, best: Math.max(best, Y === now.getFullYear() && p.ds ? p.ds.best || 0 : 0), top: top ? [NM[top[0]] || top[0], top[1]] : null, one, months, bestMonth, first: days[0] };
    };
    const st = document.createElement('style'); st.textContent = `.sd-yr-ban{display:flex;align-items:center;gap:14px;margin:0 0 18px;padding:14px 18px;border:2px solid var(--a-edge,#fff);border-radius:6px;background:var(--a-bg2,#1b1430);color:var(--a-ink,#fff);cursor:pointer;font:inherit;text-align:left;width:100%;box-shadow:4px 4px 0 var(--a-ember,#ff6b2c);transition:transform .12s ease-out,box-shadow .12s ease-out}
.sd-yr-ban b{font-family:var(--a-disp,inherit);font-weight:400;font-size:20px;line-height:1.1}.sd-yr-ban small{display:block;opacity:.8;font-size:13px;margin-top:2px}.sd-yr-ban i{font-style:normal;font-size:28px}
.sd-yr-ban:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--a-ember,#ff6b2c)}.sd-yr-ban:focus-visible{outline:3px solid var(--a-acid,#d6f54c);outline-offset:3px}
.sd-yr{position:fixed;inset:0;z-index:500;display:grid;place-items:center;padding:16px;background:rgb(10 6 16 / .78);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.sd-yr-c{position:relative;width:min(560px,100%);max-height:calc(100dvh - 32px);overflow:auto;padding:26px 24px 22px;border:2px solid #f4eef7;border-radius:8px;background:#170d1f;color:#f4eef7;box-shadow:8px 8px 0 #ff6b2c;font-family:Figtree,system-ui,sans-serif;animation:sdYrIn .45s cubic-bezier(.2,.9,.3,1.2)}
@keyframes sdYrIn{from{transform:translateY(24px) scale(.96);opacity:0}}
.sd-yr-c h2{margin:0 0 4px;font-family:"Bungee","Archivo Black",Impact,sans-serif;font-weight:400;font-size:clamp(26px,7vw,40px);line-height:1.02;text-shadow:-2px 0 0 #ff3b6b,2px 0 0 #39d0ff;overflow-wrap:break-word}
.sd-yr-c p.sd-yr-l{margin:0 0 18px;color:#bfb1cb;font-size:15px}
.sd-yr-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.sd-yr-t{padding:12px 14px;border:2px solid #47345a;border-radius:6px;background:#21142c;opacity:0;transform:translateY(10px);animation:sdYrT .5s cubic-bezier(.2,.8,.2,1) forwards}
.sd-yr-t b{display:block;font-family:"Bungee","Archivo Black",Impact,sans-serif;font-weight:400;font-size:30px;line-height:1;color:#d6f54c;font-variant-numeric:tabular-nums}.sd-yr-t span{display:block;margin-top:6px;font-size:13px;font-weight:600;color:#bfb1cb}
.sd-yr-t.w{grid-column:1/-1}.sd-yr-t.w b{color:#ff6b2c;font-size:24px}
@keyframes sdYrT{to{opacity:1;transform:none}}
.sd-yr-m{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));align-items:end;gap:4px;height:84px;margin:16px 0 4px}.sd-yr-m i{display:block;border-radius:3px 3px 0 0;background:#47345a;transform-origin:bottom;animation:sdYrB .7s cubic-bezier(.2,.8,.2,1) backwards}.sd-yr-m i.top{background:#ff6b2c}
@keyframes sdYrB{from{transform:scaleY(0)}}
.sd-yr-ml{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px;font-size:10px;color:#bfb1cb;text-align:center}
.sd-yr-a{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.sd-yr-a button{min-height:44px;padding:0 18px;border-radius:4px;font:800 15px Figtree,system-ui,sans-serif;cursor:pointer;border:2px solid #f4eef7;background:transparent;color:#f4eef7}
.sd-yr-a button.pri{background:#ff6b2c;color:#170d1f;border-color:#170d1f;box-shadow:4px 4px 0 #d6f54c}.sd-yr-a button:focus-visible,.sd-yr-x:focus-visible{outline:3px solid #d6f54c;outline-offset:3px}
.sd-yr-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:6px;border:2px solid #47345a;background:#21142c;color:#f4eef7;font-size:18px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.sd-yr-c,.sd-yr-t,.sd-yr-m i{animation:none!important;opacity:1;transform:none}.sd-yr-ban{transition:none}}`; document.head.appendChild(st);
    const shareTxt = r => `Mein Super-Daily-Jahr ${Y}\n📅 ${r.days} Tage gespielt\n🧩 ${r.solved} Rätsel gelöst\n🔥 längste Serie: ${r.best} Tage${r.top ? `\n⭐ Lieblingsspiel: ${r.top[0]}` : ''}\nhttps://sirbaluu.github.io/super-daily/`;
    const img = async r => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
      try { await document.fonts.load('80px Bungee'); } catch (e) {}
      x.fillStyle = '#170d1f'; x.fillRect(0, 0, 1080, 1350); x.strokeStyle = '#f4eef7'; x.lineWidth = 8; x.strokeRect(40, 40, 1000, 1270);
      x.fillStyle = '#ff6b2c'; x.fillRect(56, 56, 968, 14);
      x.fillStyle = '#bfb1cb'; x.font = '600 40px Figtree, sans-serif'; x.fillText('SUPER DAILY GAMES', 90, 150);
      x.fillStyle = '#f4eef7'; x.font = '96px Bungee, Impact, sans-serif'; x.fillText('MEIN JAHR', 90, 270); x.fillStyle = '#d6f54c'; x.fillText(String(Y), 90, 380);
      const rows = [[r.days, 'Tage gespielt'], [r.solved, 'Rätsel gelöst'], [r.best, 'Tage längste Serie'], [r.one, 'im 1. Versuch']];
      rows.forEach(([n, l], i) => { const y = 520 + i * 150; x.fillStyle = '#ff6b2c'; x.font = '110px Bungee, Impact, sans-serif'; x.fillText(String(n), 90, y); x.fillStyle = '#f4eef7'; x.font = '600 44px Figtree, sans-serif'; x.fillText(l, 90 + x.measureText(String(n)).width * 0 + 380, y - 22); });
      if (r.top) { x.fillStyle = '#bfb1cb'; x.font = '600 40px Figtree, sans-serif'; x.fillText('Lieblingsspiel', 90, 1150); x.fillStyle = '#f4eef7'; x.font = '64px Bungee, Impact, sans-serif'; x.fillText(r.top[0].toUpperCase(), 90, 1230); }
      return new Promise(res => c.toBlob(res, 'image/png')); };
    const open = () => { const r = calc(read()); if (!r) return; const prevFocus = document.activeElement;
      const max = Math.max(...r.months, 1), w = document.createElement('div'); w.className = 'sd-yr'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'sd-yr-h');
      w.innerHTML = `<div class="sd-yr-c"><button class="sd-yr-x" type="button" aria-label="Schließen">✕</button><h2 id="sd-yr-h">Dein Jahr ${Y}</h2><p class="sd-yr-l">Seit ${new Date(r.first + 'T12:00').toLocaleDateString('de-AT', { day: 'numeric', month: 'long' })} dabei. Das ist dein Super-Daily-Jahr in Zahlen.</p>
<div class="sd-yr-g"><div class="sd-yr-t" style="animation-delay:.05s"><b>${r.days}</b><span>Tage gespielt</span></div><div class="sd-yr-t" style="animation-delay:.15s"><b>${r.solved}</b><span>Rätsel gelöst</span></div><div class="sd-yr-t" style="animation-delay:.25s"><b>${r.best}</b><span>Tage längste Serie</span></div><div class="sd-yr-t" style="animation-delay:.35s"><b>${r.one}</b><span>im ersten Versuch</span></div>${r.top ? `<div class="sd-yr-t w" style="animation-delay:.45s"><b>${r.top[0]}</b><span>dein Lieblingsspiel, ${r.top[1]}-mal gelöst</span></div>` : ''}</div>
<div class="sd-yr-m" aria-label="Gelöste Rätsel pro Monat">${r.months.map((n, i) => `<i class="${i === r.bestMonth ? 'top' : ''}" style="height:${Math.max(4, Math.round(n / max * 84))}px;animation-delay:${.4 + i * .04}s" title="${MON[i]}: ${n}"></i>`).join('')}</div><div class="sd-yr-ml" aria-hidden="true">${MON.map(m => `<span>${m}</span>`).join('')}</div>
<div class="sd-yr-a"><button class="pri" type="button" data-a="img">Bild teilen</button><button type="button" data-a="txt">Text kopieren</button></div></div>`;
      const close = () => { w.remove(); document.removeEventListener('keydown', key); if (prevFocus && prevFocus.focus) prevFocus.focus(); }, key = e => { if (e.key === 'Escape') close(); };
      w.addEventListener('click', async e => { if (e.target === w || e.target.closest('.sd-yr-x')) return close(); const b = e.target.closest('[data-a]'); if (!b) return;
        if (b.dataset.a === 'txt') { try { await navigator.clipboard.writeText(shareTxt(r)); b.textContent = 'Kopiert ✓'; } catch (er) { b.textContent = 'Kopieren nicht möglich'; } }
        else { const bl = await img(r), f = new File([bl], `super-daily-${Y}.png`, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], text: shareTxt(r) }); } catch (er) {} }
          else { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); b.textContent = 'Bild gespeichert ✓'; } } });
      document.addEventListener('keydown', key); document.body.appendChild(w); w.querySelector('.sd-yr-x').focus(); };
    const ban = () => { const land = document.querySelector('#landing .hb'); if (!land || !season()) return; const r = calc(read()); const old = land.querySelector('.sd-yr-ban'); if (!r) { if (old) old.remove(); return; } if (old) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-yr-ban'; b.innerHTML = `<i aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/></svg></i><span><b>Dein Jahr ${Y}</b><small>${r.days} Tage, ${r.solved} Rätsel – dein Rückblick ist da</small></span>`; b.addEventListener('click', open);
      const top = land.querySelector('.hb-top'); if (top) top.parentNode.insertBefore(b, top); else land.prepend(b); };
    setInterval(ban, 2000); ban(); if (FORCE) setTimeout(open, 1200);
  }
  // 1.12. UI5: Feinschliff aus Spielersicht – einheitliche Umschalter, Rückmeldung bei jedem Tipp, größere Tippflächen, keine durchscheinende Abgabe-Leiste
  {
    const st = document.createElement('style'); st.id = 'sd-ui5';
    st.textContent = `
/* Rechnix (schmale Handys): 10 Ziffern in einer Reihe waren nur 27 px breit – jetzt 2 Reihen à 5 (nur bei genug Höhe, sonst rutscht „Prüfen“ aus dem Bild) */
@media (max-width:420px) and (min-height:800px){html:root #rechnix .rx-kb>div:first-child{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}html:root #rechnix .rx-kb>div:first-child>.rx-k{width:auto!important;min-width:0;flex:none}}
/* Hinweis-Leiste: OK-Knopf war 24 px hoch – Trefferfläche auf 44 px vergrößert, Optik bleibt */
.legal-ok{position:relative}.legal-ok::after{content:"";position:absolute;inset:-10px -6px}
/* Reborder (Handy): gesperrte Abgabe-Leiste war zu 45 % durchsichtig – Inhalt schien durch. Leiste bleibt deckend, nur die Schrift wird blass */
@media (max-width:700px){html:root #reborder:not([hidden]) .rb-submit:disabled{opacity:1!important;background:rgb(12 14 24 / .97)!important;color:rgb(232 237 244 / .45)!important;box-shadow:none!important;filter:none!important}}
/* Tagesspiele mit fester Leiste (Handy): Platz für die Leiste nach der Fußzeile statt als leeres Loch über ihr */
@media (max-width:700px){html:root #sizeit:not([hidden]):has(.sz-act),html:root #weltpin:not([hidden]):has(.wp-go),html:root #reborder:not([hidden]):has(.rb-submit){padding-bottom:12px!important}
 body:has(#sizeit:not([hidden]) .sz-act,#weltpin:not([hidden]) .wp-go,#reborder:not([hidden]) .rb-submit) .wrap{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}}
/* Heute/Endlos-Umschalter (Flaggix, Kronix, Rechnix, Größenduell) wie in den übrigen Tagesspielen: Pille, 44 px hoch, Hover */
.fx-seg,.kx-seg,.rx-seg,.gd-seg{border-radius:999px!important}
.fx-seg>button,.kx-seg>button,.rx-seg>button,.gd-seg>button{min-height:44px!important;border-radius:999px!important;transition:background-color .18s,color .18s}
@media (hover:hover){.fx-seg>button:hover:not([aria-pressed="true"]),.kx-seg>button:hover:not([aria-pressed="true"]),.rx-seg>button:hover:not([aria-pressed="true"]),.gd-seg>button:hover:not([aria-pressed="true"]){background:rgb(255 255 255 / .08);color:#fff}}
.fx-seg>button:active,.kx-seg>button:active,.rx-seg>button:active,.gd-seg>button:active{transform:scale(.96)}
/* Quiz-Arena: Modus-Karten einheitlich linksbündig (vorher je nach Textlänge mal links, mal mittig) + Hover */
.qz-big{justify-content:flex-start!important}
@media (hover:hover){.qz-big{transition:translate .18s,filter .18s}.qz-big:hover{translate:0 -2px;filter:brightness(1.05)}}
/* Rechnix-Tasten und Kronix-Felder: sichtbare Rückmeldung bei Hover und Druck */
.rx-k{transition:transform .08s,filter .12s}.rx-k:active{transform:scale(.92);filter:brightness(.9)}
@media (hover:hover){.rx-k:hover{filter:brightness(1.1)}.kx-c:hover:not(:focus-visible){outline:3px solid rgb(0 0 0 / .35);outline-offset:-3px}}
.kx-c{transition:filter .12s}.kx-c:active{filter:brightness(.85)}
.abt-go{transition:transform .08s}.abt-go:active{transform:scale(.96)}
/* Größere Tippflächen am Handy ohne Layout-Verschiebung: Logo-Link, „Über & Datenschutz“, Quellen-Link in Size It Up */
@media (pointer:coarse){#homelink{padding-block:8px}#abtaucher .abt-q{width:44px!important;height:44px!important;min-width:44px!important}.w1foot a[data-w1info]{min-height:44px;box-sizing:border-box}.sz-fact a{padding:14px 4px;margin:0 -4px}}
/* Startseite, Tagesrunde: Fokusring war weiß und auf dem hellen Creme-Hintergrund unsichtbar – jetzt wie die übrigen Startseiten-Karten (dunkel Säure-Grün, hell Glut-Orange) */
.hb-rc:focus-visible b{outline:3px solid var(--a-acid,#d6f54c)!important;outline-offset:3px!important}
html[data-ui="hell"] .hb-rc:focus-visible b{outline-color:var(--a-ember,#ff6b2c)!important}
@media (prefers-reduced-motion:reduce){.fx-seg>button,.kx-seg>button,.rx-seg>button,.gd-seg>button,.qz-big,.rx-k,.kx-c,.abt-go{transition:none!important}.fx-seg>button:active,.kx-seg>button:active,.rx-seg>button:active,.gd-seg>button:active,.rx-k:active,.abt-go:active{transform:none}.qz-big:hover{translate:none}}`;
    document.head.appendChild(st);
  }
})();

/* 1.12.2026: Haus-Symbol in jedem Spiel. In der Kopfzeile vor "Super Daily" und schwebend oben links in den 3D-Lobbys (Arena, Lanes, Turbo-Ball, Urzeit-Insel). */
(() => {
  const HOUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-6h4v6"/></svg>';
  const st = document.createElement('style');
  st.textContent = `#homelink{display:inline-flex;align-items:center;gap:10px}
#homelink .sd-hico{display:inline-grid;place-items:center;flex:none;width:34px;height:34px;border-radius:11px;background:linear-gradient(135deg,#7c5cff,#c084fc);color:#fff;box-shadow:0 6px 16px -6px rgb(124 92 255 / .7);transition:transform .2s}
#homelink:hover .sd-hico{transform:translateY(-1px) rotate(-6deg)}
#homelink .sd-hico svg{width:19px;height:19px}
.sd-home3d{position:fixed;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));z-index:400;display:none;place-items:center;width:42px;height:42px;border-radius:13px;background:rgb(12 14 30 / .72);color:#fff;border:1px solid rgb(255 255 255 / .22);backdrop-filter:blur(8px);box-shadow:0 8px 20px -8px rgb(0 0 0 / .7);text-decoration:none;transition:transform .15s}
.sd-home3d.on{display:grid}.sd-home3d:hover{transform:translateY(-1px)}.sd-home3d:active{transform:scale(.92)}
.sd-home3d svg{width:21px;height:21px}
.sd-home3d:focus-visible{outline:3px solid #c084fc;outline-offset:2px}`;
  document.head.appendChild(st);
  const de = () => !/^en/.test(document.documentElement.lang || 'de');
  const fix = () => { const a = document.getElementById('homelink'); if (a && !a.querySelector('.sd-hico')){ const i = document.createElement('span'); i.className = 'sd-hico'; i.innerHTML = HOUSE; a.insertBefore(i, a.firstChild); } };
  const b = document.createElement('a'); b.className = 'sd-home3d'; b.innerHTML = HOUSE;
  b.href = new URL('./', document.baseURI).href;
  document.body.appendChild(b);
  const vis = sel => { const e = document.querySelector(sel); if (!e) return false; const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && e.getClientRects().length > 0; };
  const tick = () => {
    fix();
    const on = vis('#arena-lobby') || vis('#lanes.inlobby') || vis('#turbo.lob') || vis('#wild .wl');
    b.classList.toggle('on', on);
    const tip = de() ? 'Zur Startseite' : 'Home'; if (b.title !== tip){ b.title = tip; b.setAttribute('aria-label', tip); }
  };
  tick(); setInterval(tick, 600);
})();

/* 1.12.2026: Abtaucher-Wasser hochwertiger – Lichtfächer statt Streifen, Zonen-Grenzen mit Namen, leuchtende Tiefsee, Meeresboden */
(() => {
  const st = document.createElement('style');
  st.textContent = `.abt-rays{left:-10%;right:-10%;height:calc(380 * var(--ppm));background:conic-gradient(from 168deg at 38% -6%,transparent 0 3deg,rgb(255 255 255 / .17) 5deg 8deg,transparent 11deg 15deg,rgb(255 255 255 / .1) 17deg 19deg,transparent 22deg 27deg,rgb(255 255 255 / .14) 29deg 33deg,transparent 36deg 40deg,rgb(255 255 255 / .08) 42deg 44deg,transparent 47deg)!important;filter:blur(5px);transform-origin:38% 0;animation:sdRaySway 9s ease-in-out infinite alternate!important}
@keyframes sdRaySway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.abt-zb{position:absolute;left:0;right:var(--scw,54px);top:calc(var(--sky) + var(--m) * var(--ppm));height:0;z-index:1;pointer-events:none}
.abt-zb i{position:absolute;left:0;right:0;top:-1px;height:2px;background:linear-gradient(90deg,transparent,rgb(150 235 255 / .4) 15%,rgb(150 235 255 / .4) 85%,transparent);box-shadow:0 0 14px 2px rgb(110 220 255 / .25)}
.abt-zb i::after{content:"";position:absolute;left:0;right:0;top:2px;height:calc(40 * var(--ppm));background:linear-gradient(rgb(0 10 30 / .22),transparent)}
.abt-zb b{position:absolute;left:12px;top:8px;display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgb(3 16 36 / .6);border:1px solid rgb(150 235 255 / .25);color:#d9f6ff;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;backdrop-filter:blur(4px);white-space:nowrap}
.abt-zb small{font-size:10px;opacity:.7;letter-spacing:.02em}
.abt-bio{position:absolute;left:0;right:0;top:calc(var(--sky) + 380 * var(--ppm));height:calc(640 * var(--ppm));pointer-events:none;background-image:radial-gradient(circle,rgb(120 255 225 / .95) 0 1.4px,transparent 3px),radial-gradient(circle,rgb(185 150 255 / .85) 0 1.2px,transparent 3px),radial-gradient(circle,rgb(255 230 140 / .7) 0 1px,transparent 2.5px);background-size:130px 170px,210px 150px,170px 230px;background-position:10px 20px,70px 90px,40px 10px;-webkit-mask:linear-gradient(transparent,#000 25%,#000);mask:linear-gradient(transparent,#000 25%,#000);animation:sdBio 6s ease-in-out infinite alternate}
@keyframes sdBio{from{opacity:.45;background-position:10px 20px,70px 90px,40px 10px}to{opacity:1;background-position:22px 4px,58px 70px,52px -8px}}
.abt-floor{position:absolute;left:0;width:100%;top:calc(var(--sky) + 975 * var(--ppm));height:calc(var(--H) + 40px);pointer-events:none}
.abt-zs{position:absolute;left:0;width:100%;top:calc(var(--sky) + var(--m) * var(--ppm));height:calc(var(--h) * var(--ppm));pointer-events:none;overflow:visible}
.abt-kelp{transform-box:fill-box;transform-origin:50% 100%;animation:sdKelp 6s ease-in-out infinite}@keyframes sdKelp{50%{transform:skewX(4deg)}}
.abt-glow{filter:drop-shadow(0 0 3px #7dffe0)}.abt-glow ellipse{animation:sdGl 2.6s ease-in-out infinite}.abt-glow ellipse:nth-child(2n){animation-delay:-1.3s}@keyframes sdGl{50%{opacity:.25}}
.abt-zb{z-index:2}
.abt-floor .f2{fill:#0b2034}.abt-floor .f1{fill:#071624}
.abt-water{box-shadow:inset 0 30px 40px -30px rgb(255 255 255 / .25)}
@media (prefers-reduced-motion:reduce){.abt-rays,.abt-bio{animation:none!important}}`;
  document.head.appendChild(st);
})();

/* Gemeinsames Layout der Rate-Dailys (Kicker-dle, Pokémon, Bleach, Naruto …): größere Hierarchie, breite Eingabe,
   ruhigere Hinweise, Fortschritts-Chips (Versuche, Level) und Jubel bei richtiger Antwort. Nur Darstellung – keine Spiellogik. */
(() => {
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('rm');
  const css = `
#board:has(#guess){--sdr:22px;padding:clamp(16px,2.6vw,34px);gap:clamp(12px,1.6vw,20px);border-radius:var(--sdr);border:1px solid color-mix(in srgb,var(--c) 28%,var(--line));
 background:radial-gradient(120% 60% at 12% -10%,color-mix(in srgb,var(--c) 16%,transparent),transparent 60%),var(--board-bg,var(--panel));
 box-shadow:0 1px 0 color-mix(in srgb,#fff 8%,transparent) inset,0 30px 60px -44px color-mix(in srgb,var(--c) 70%,#000)}
#board:has(#guess) .head{gap:8px 16px;align-items:center}
#board:has(#guess) .head h2{font-size:clamp(34px,5.4vw,60px);line-height:1;letter-spacing:.01em;text-shadow:0 0 28px color-mix(in srgb,var(--c) 45%,transparent)}
#board:has(#guess) .head .meta{padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--c) 12%,transparent);border:1px solid color-mix(in srgb,var(--c) 25%,transparent);font-weight:600}
#board:has(#guess) .seg{padding:4px;gap:4px;border-radius:16px;background:var(--panel-2);border:1px solid var(--line);align-self:stretch;width:100%;max-width:520px}
#board:has(#guess) .seg button{flex:1;border:0;border-radius:12px;padding:11px 10px;font-size:15px;font-weight:700;color:var(--muted);transition:background .2s,color .2s,transform .12s}
#board:has(#guess) .seg button:hover{color:var(--fg)}
#board:has(#guess) .seg button:active{transform:scale(.97)}
#board:has(#guess) .seg button[aria-pressed="true"]{background:var(--c);color:#0e1116;box-shadow:0 8px 18px -10px var(--c)}
#board:has(#guess) .kind{border-radius:14px;padding:10px 16px;flex-direction:row;gap:10px;min-width:0}
#board:has(#guess) .q{font-size:clamp(20px,2.6vw,28px);line-height:1.2;font-weight:700}
#board:has(#guess) .legend{gap:8px}
#board:has(#guess) .legend span{display:inline-flex;align-items:center;padding:4px 10px;border-radius:999px;background:var(--panel-2);border:1px solid var(--line);font-size:12.5px}
#board:has(#guess) .legend span.plain{background:none;border-color:transparent}
.sdd-stat{display:flex!important;flex-wrap:wrap;gap:8px;align-items:center;color:var(--muted)}
.sdd-chip{display:inline-flex;align-items:baseline;gap:7px;padding:7px 13px;border-radius:12px;background:var(--panel-2);border:1px solid var(--line);font-size:13px;font-weight:600;color:var(--muted)}
.sdd-chip b{font-size:20px;line-height:1;color:var(--fg);font-variant-numeric:tabular-nums}
.sdd-chip.att b{color:var(--c)}
.sdd-chip.bump b{animation:sddBump .5s cubic-bezier(.2,1.6,.3,1)}
@keyframes sddBump{0%{transform:scale(1)}40%{transform:scale(1.5)}100%{transform:scale(1)}}
.sdd-lv{margin-left:auto}
#board:has(#guess) .search{max-width:none;width:100%}
#board:has(#guess) .search input{height:clamp(54px,6.4vw,68px);font-size:clamp(17px,2vw,21px);padding:0 20px 0 54px;border-radius:18px;border:2px solid color-mix(in srgb,var(--c) 45%,var(--line));
 background-color:var(--panel-2);color:var(--fg);transition:border-color .2s,box-shadow .2s}
#board:has(#guess) .search input:focus{outline:0;border-color:var(--c);box-shadow:0 0 0 5px color-mix(in srgb,var(--c) 22%,transparent),0 14px 34px -18px var(--c)}
footer,.foot,.legal{color:var(--muted)}
footer a,.foot a{color:var(--fg)}
#board:has(#guess) .sugg{border-radius:16px;overflow:hidden}
#board:has(#guess) .w1tip{border:0;border-left:3px solid color-mix(in srgb,var(--c) 70%,transparent);border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 7%,transparent);color:var(--muted)}
#board:has(#guess) .hints{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}
#board:has(#guess) .hint{border-radius:14px;padding:12px 14px;display:flex;align-items:center;gap:10px}
#board:has(#guess) .hint.locked{background:repeating-linear-gradient(135deg,transparent 0 9px,color-mix(in srgb,var(--fg) 4%,transparent) 9px 18px),var(--panel-2);border-style:dashed;color:var(--muted);font-size:13px;cursor:default}
#board:has(#guess) .hint.locked::before{content:"🔒";font-size:14px;opacity:.7}
#board:has(#guess) > .note:last-child{font-size:13px;padding-top:6px;border-top:1px solid var(--line)}
@media (max-width:520px){.sdd-lv{margin-left:0}#board:has(#guess) .hints{grid-template-columns:1fr}}
.sdd-win{position:fixed;inset:0;z-index:66;pointer-events:none;overflow:hidden}
.sdd-win i{position:absolute;left:50%;top:44%;width:10px;height:10px;border-radius:3px;background:var(--c,#7aa2ff);animation:sddBurst 1.1s cubic-bezier(.1,.8,.3,1) forwards}
@keyframes sddBurst{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
#board.sdd-flash{animation:sddFlash .9s ease-out}
@keyframes sddFlash{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--c) 70%,transparent)}100%{box-shadow:0 0 0 38px transparent}}
@media (prefers-reduced-motion:reduce){.sdd-chip.bump b,#board.sdd-flash,.sdd-win i{animation:none!important}}
html.rm .sdd-chip.bump b,html.rm #board.sdd-flash,html.rm .sdd-win i{animation:none!important}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // gemeinsame Leiste laden (Profil-Level, Jubel-Banner)
  const me = document.currentScript && document.currentScript.src;
  if (!window.SDUI) { const s = document.createElement('script'); s.src = me ? me.replace(/sd-plus\.js.*$/, 'sd-game-ui.js') : 'js/sd-game-ui.js'; s.async = true; s.onload = () => { document.querySelectorAll('[data-sdd]').forEach(n => delete n.dataset.sdd); decorate(); }; document.head.appendChild(s); }

  let lastAtt = null;
  function decorate() {
    const b = document.getElementById('board'); if (!b || !b.querySelector('#guess')) return;
    const n = [...b.querySelectorAll(':scope > .note')].find(x => /Versuche|attempts|tries/i.test(x.textContent) && !x.dataset.sdd);
    if (!n) return;
    const bs = n.querySelectorAll('b'), day = bs[0] ? bs[0].textContent : '', att = bs[1] ? bs[1].textContent : '0';
    const de = (document.documentElement.lang || 'de').startsWith('de');
    n.dataset.sdd = '1'; n.classList.add('sdd-stat');
    n.innerHTML = '<span class="sdd-chip">' + (de ? 'Tagesrätsel' : 'Daily') + ' <b>' + day + '</b></span><span class="sdd-chip att' + (lastAtt !== null && lastAtt !== att ? ' bump' : '') + '">' + (de ? 'Versuche' : 'Attempts') + ' <b>' + att + '</b></span>' + '<span class="sdd-lv"></span>';
    lastAtt = att;
    const slot = n.querySelector('.sdd-lv');
    if (slot && window.SDUI && SDUI.levelChip) { try { slot.innerHTML = SDUI.levelChip().replace('href="../#profil"','href="./#profil"'); } catch (e) { slot.remove(); } }
  }
  function win() {
    if (RM()) return;
    const b = document.getElementById('board'); if (b) { b.classList.remove('sdd-flash'); void b.offsetWidth; b.classList.add('sdd-flash'); }
    const h = document.createElement('div'); h.className = 'sdd-win';
    const cols = ['var(--c)', '#ffd54a', '#34d399', '#f472b6', '#38bdf8'];
    for (let i = 0; i < 28; i++) { const e = document.createElement('i'), a = Math.random() * 6.283, d = 120 + Math.random() * 260; e.style.cssText = '--x:' + Math.cos(a) * d + 'px;--y:' + (Math.sin(a) * d - 40) + 'px;--r:' + (Math.random() * 540 - 270) + 'deg;background:' + cols[i % 5]; h.appendChild(e); }
    document.body.appendChild(h); setTimeout(() => h.remove(), 1300);
    if (window.SDUI && SDUI.cheer) { try { SDUI.cheer((document.documentElement.lang || 'de').startsWith('de') ? 'Richtig!' : 'Correct!'); } catch (e) {} }
  }
  let seenConf = false;
  new MutationObserver(() => {
    decorate();
    const c = document.getElementById('confetti'), on = !!(c && !c.hidden);
    if (on && !seenConf) win(); seenConf = on;
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  decorate();
})();

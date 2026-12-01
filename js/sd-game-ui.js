/* Super Daily – gemeinsame Spiel-Leiste für eigenständige Spiele (Super Rare, Rare Med).
   1.12.2026: Haus-Symbol oben links (zur Startseite), Profil-Level aus dem Super-Daily-Profil (dle-arena:v3 → prog.xp),
   XP-Gutschrift einmal pro Spiel und Tag, Jubel-Effekte (Punkte-Burst, Lob-Banner). Verändert keine Spiellogik und keine Lösungen. */
(() => {
  const KEY = 'dle-arena:v3', RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TITLES = { de: ['Neuling', 'Lehrling', 'Kenner', 'Profi', 'Experte', 'Meister', 'Großmeister', 'Legende', 'Mythos'], en: ['Rookie', 'Apprentice', 'Adept', 'Pro', 'Expert', 'Master', 'Grandmaster', 'Legend', 'Myth'] };
  // gleiche Formel wie lvOf() in js/app.js
  const lvOf = xp => { let L = 1, need = 100; xp = Math.max(0, xp | 0); while (xp >= need) { xp -= need; L++; need = 100 + (L - 1) * 40; } return { L, cur: xp, need, ti: Math.min(8, Math.floor((L - 1) / 5)) }; };
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const dk = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const lang = () => (document.documentElement.lang || 'de').startsWith('de') ? 'de' : 'en';

  const css = `
.sdui-home{display:inline-grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;color:var(--sdui-ink,currentColor);background:var(--sdui-bg,rgb(127 127 127 / .14));border:1px solid var(--sdui-line,rgb(127 127 127 / .28));text-decoration:none;transition:transform .18s,background .2s,box-shadow .2s;margin-right:2px;position:relative}
.sdui-home:hover{transform:translateY(-1px);box-shadow:0 6px 16px -8px rgb(0 0 0 / .5)}
.sdui-home:active{transform:scale(.92)}
.sdui-home:focus-visible{outline:3px solid var(--sdui-acc,#7c5cff);outline-offset:2px}
.sdui-home svg{width:21px;height:21px}
.sdui-home::after{content:attr(data-tip);position:absolute;left:0;top:calc(100% + 6px);white-space:nowrap;font:600 11px/1 system-ui,sans-serif;padding:5px 7px;border-radius:6px;background:#111;color:#fff;opacity:0;transform:translateY(-3px);transition:.15s;pointer-events:none;z-index:50}
.sdui-home:hover::after{opacity:1;transform:none}
.sdui-lv{display:inline-flex;align-items:center;gap:8px;padding:5px 10px 5px 5px;border-radius:999px;background:var(--sdui-bg,rgb(127 127 127 / .14));border:1px solid var(--sdui-line,rgb(127 127 127 / .28));font:700 12px/1 system-ui,sans-serif;color:var(--sdui-ink,currentColor);text-decoration:none;white-space:nowrap}
.sdui-lv b{display:grid;place-items:center;min-width:24px;height:24px;padding:0 5px;border-radius:999px;background:var(--sdui-acc,#7c5cff);color:var(--sdui-on,#fff);font-size:12px}
.sdui-lv i{display:block;width:46px;height:5px;border-radius:3px;background:rgb(127 127 127 / .3);overflow:hidden}
.sdui-lv i u{display:block;height:100%;background:var(--sdui-acc,#7c5cff);transition:width 1s cubic-bezier(.2,.8,.2,1)}
.sdui-xp{position:fixed;left:0;right:0;text-align:center;bottom:16%;z-index:70;pointer-events:none;font:800 clamp(22px,6vw,34px)/1 system-ui,sans-serif;color:var(--sdui-acc,#7c5cff);text-shadow:0 2px 0 rgb(0 0 0 / .25),0 0 24px color-mix(in srgb,var(--sdui-acc,#7c5cff) 60%,transparent);animation:sduiXp 1.5s cubic-bezier(.2,.8,.2,1) both}
@keyframes sduiXp{0%{opacity:0;transform:translateY(24px) scale(.6)}18%{opacity:1;transform:scale(1.12)}30%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:translateY(-40px) scale(.95)}}
.sdui-cheer{position:fixed;left:8px;right:8px;top:34%;z-index:69;pointer-events:none;text-align:center;font:900 clamp(30px,9vw,58px)/1 system-ui,sans-serif;letter-spacing:.02em;text-transform:uppercase;color:#fff;-webkit-text-stroke:7px var(--c,#7c5cff);paint-order:stroke fill;text-shadow:0 5px 0 rgb(0 0 0 / .28),0 10px 30px rgb(0 0 0 / .35);animation:sduiCheer 1.4s cubic-bezier(.2,.9,.3,1.3) both}
@keyframes sduiCheer{0%{opacity:0;transform:scale(.3) rotate(-8deg)}25%{opacity:1;transform:scale(1.08) rotate(2deg)}40%{transform:scale(1) rotate(0)}75%{opacity:1}100%{opacity:0;transform:translateY(-30px) scale(1.05)}}
.sdui-ring{position:fixed;z-index:68;pointer-events:none;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:4px solid var(--c,#7c5cff);animation:sduiRing .8s ease-out both}
@keyframes sduiRing{to{transform:scale(9);opacity:0;border-width:1px}}
@media (prefers-reduced-motion:reduce){.sdui-xp,.sdui-cheer,.sdui-ring{animation-duration:.01s}}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const HOUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-6h4v6"/></svg>';

  const SDUI = window.SDUI = {
    lvOf,
    profile(){ const s = read(), p = s.prog; const xp = p && typeof p.xp === 'number' ? p.xp : 0; const l = lvOf(xp); return { has: !!p, xp, L: l.L, cur: l.cur, need: l.need, title: TITLES[lang()][l.ti] }; },
    /* Haus-Symbol vor das erste Element der Kopfzeile setzen */
    mountHome(header, href = '../'){
      if (!header || header.querySelector('.sdui-home')) return;
      const a = document.createElement('a'); a.className = 'sdui-home'; a.href = href; a.innerHTML = HOUSE;
      const tip = lang() === 'de' ? 'Zur Startseite' : 'Home'; a.setAttribute('aria-label', tip); a.dataset.tip = tip; a.title = '';
      header.insertBefore(a, header.firstChild);
      SDUI._home = a;
    },
    /* Level-Abzeichen (Profil-Level aus Super Daily) */
    levelChip(){
      const p = SDUI.profile(), de = lang() === 'de';
      return `<a class="sdui-lv" href="../#profil" title="${de ? 'Dein Super-Daily-Level' : 'Your Super Daily level'}: ${p.title} · ${p.cur}/${p.need} XP"><b>${p.L}</b><span>${p.title}</span><i><u style="width:${Math.round(p.cur / p.need * 100)}%"></u></i></a>`;
    },
    /* XP einmal pro Spiel und Tag ins Profil buchen. Gibt {xp, before, after, up} zurück oder null. */
    award(game, date, xp){
      xp = Math.max(0, Math.round(xp)); const flag = 'sdui:xp:' + game + ':' + date;
      try { if (localStorage.getItem(flag)) return null; } catch (e) { return null; }
      const s = read(); if (!s.prog || typeof s.prog.xp !== 'number') { try { localStorage.setItem(flag, '0'); } catch (e) {} return null; }
      const before = lvOf(s.prog.xp).L, today = dk(new Date());
      s.prog.xp += xp; s.prog.games = s.prog.games || {}; s.prog.games[game] = 1;
      s.prog.hist = s.prog.hist || {}; if (date === today) s.prog.hist[today] = (s.prog.hist[today] || 0) + 1;
      s.prog.cnt = s.prog.cnt || {}; s.prog.cnt.solved = (s.prog.cnt.solved || 0) + 1;
      try { localStorage.setItem(KEY, JSON.stringify(s)); localStorage.setItem(flag, String(xp)); } catch (e) { return null; }
      const after = lvOf(s.prog.xp).L; return { xp, before, after, up: after > before };
    },
    /* Jubel: großes Lob-Wort, Ring-Welle, schwebende Punkte */
    cheer(word, color, at){
      const c = document.createElement('div'); c.className = 'sdui-cheer'; c.textContent = word; c.style.setProperty('--c', color || '#7c5cff');
      document.body.appendChild(c); setTimeout(() => c.remove(), 1500);
      if (!RM){ const r = at && at.getBoundingClientRect ? at.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
        [0, 180].forEach(d => setTimeout(() => { const box = document.createElement('div'); box.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:68'; const g = document.createElement('div'); g.className = 'sdui-ring'; box.appendChild(g); g.style.setProperty('--c', color || '#7c5cff'); g.style.left = (r.left + r.width / 2) + 'px'; g.style.top = (r.top + r.height / 2) + 'px'; document.body.appendChild(box); setTimeout(() => box.remove(), 900); }, d)); }
    },
    xpPop(text){ const e = document.createElement('div'); e.className = 'sdui-xp'; e.textContent = text; document.body.appendChild(e); setTimeout(() => e.remove(), 1600); }
  };
})();

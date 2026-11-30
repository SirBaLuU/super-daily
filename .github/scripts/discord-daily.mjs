// Super Daily → Discord: ein Post pro Tag mit den Tagesrätseln (Webhook, kein Bot).
const hook = process.env.DISCORD_WEBHOOK_URL, role = (process.env.DISCORD_ROLE_ID || '').trim();
if (!hook) { console.log('Kein DISCORD_WEBHOOK_URL gesetzt, nichts gepostet.'); process.exit(0); }
if (!/^https:\/\/(discord\.com|discordapp\.com|canary\.discord\.com|ptb\.discord\.com)\/api\/webhooks\//.test(hook)) { console.error('DISCORD_WEBHOOK_URL ist keine Discord-Webhook-Adresse.'); process.exit(1); }
const SITE = 'https://sirbaluu.github.io/super-daily/';
const now = new Date(), day = now.toLocaleDateString('de-AT', { timeZone: 'Europe/Vienna', weekday: 'long', day: 'numeric', month: 'long' });
const RATE = [['Naruto', 'naruto'], ['One Piece', 'one-piece'], ['Dragon Ball', 'dragon-ball'], ['Bleach', 'bleach'], ['Pokémon', 'pokemon'], ['League of Legends', 'league-of-legends'], ['Valorant', 'valorant'], ['Rainbow Six Siege', 'rainbow-six-siege'], ['Clash Royale', 'clash-royale'], ['Fortnite', 'fortnite'], ['Kicker-dle', 'fussball'], ['Boostle', 'boostle']];
const DAY = [['Quintix', 'quintix'], ['Tagesquiz', 'tagesquiz'], ['Weltpin', 'weltpin'], ['Flaggix', 'flaggix'], ['Kronix', 'kronix'], ['Rechnix', 'rechnix'], ['Größenduell', 'groessenduell'], ['Size It Up', 'size-it-up'], ['Reborder', 'reborder'], ['Abtaucher', 'abtaucher'], ['Super Rare', 'super-rare'], ['Rare Med', 'rare-med']];
// Spiel des Tages für den Discord-Post: fest aus dem Datum, für alle gleich
const n = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 864e5), pick = RATE[n % RATE.length];
const list = a => a.map(([t, s]) => `[${t}](${SITE}${s}/)`).join(' · ');
const body = {
  username: 'Super Daily',
  content: role ? `<@&${role}> Neue Rätsel sind da!` : 'Neue Rätsel sind da!',
  allowed_mentions: { roles: role ? [role] : [] },
  embeds: [{
    title: `Super Daily – ${day}`,
    url: SITE,
    color: 0xff6b2c,
    description: `**Heute im Fokus: [${pick[0]}](${SITE}${pick[1]}/)**\nErgebnis mit „Ergebnis kopieren“ hier im Kanal posten.`,
    fields: [{ name: 'Rate-Spiele', value: list(RATE) }, { name: 'Tagesspiele', value: list(DAY) }],
    footer: { text: 'Neue Rätsel jeden Tag um Mitternacht' }
  }]
};
const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
if (!r.ok) { console.error('Discord antwortet', r.status, (await r.text()).slice(0, 300)); process.exit(1); }
console.log('Gepostet:', day, pick[0]);

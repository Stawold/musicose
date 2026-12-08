// Captures d'écran déterministes (grand écran + téléphones, 4 manches) pour comparer l'apparence avant / après un changement.
// Prérequis : playwright (+ Chromium).
// Lancement : SHOTS_DIR=/chemin/dossier [BRAND=ose|client-test] node tests/e2e/visual.mjs
// Comparaison : node tests/e2e/compare.mjs dossierA dossierB
//
// Déterminisme : Math.random est « semé » dans chaque page (même code de partie, mêmes propositions),
// les animations CSS sont coupées à la capture, et les éléments qui dépendent de l'heure (décompte, barre de temps,
// barres de la manche 4) sont masqués.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { createServer } from 'vite';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const { chromium } = playwright;

const OUT = process.env.SHOTS_DIR;
if (!OUT) { console.error('SHOTS_DIR manquant'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const BRAND = process.env.BRAND || 'ose';
const PORT = 5198;
const BASE = `http://localhost:${PORT}`;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const songs = Array.from({ length: 65 }, (_, i) => ({
  id: i + 1, title: `Titre ${i + 1}`, artist: `Prenom${i + 1} Nom${i + 1}`, file: `${i + 1}.mp3`,
  ...(i >= 15 && i <= 29 ? { theme: `Theme ${i + 1}` } : {}),
}));
songs[0].choices = [1, 2, 3].map(n => ({ title: `Faux ${n}`, artist: `Faux Artiste ${n}` }));
const playlist = { name: 'Playlist de test', songs };

const seedFn = (seed) => {
  let a = seed >>> 0;
  Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};

const server = await createServer({ configFile: 'vite.e2e.config.js', server: { port: PORT, strictPort: true }, logLevel: 'error' });
await server.listen();
const browser = await chromium.launch();
const context = await browser.newContext({ deviceScaleFactor: 1 });
await context.route('https://kvdb.io/**', (route) => route.abort('connectionreset'));
await context.route('**/playlists/**', (route) => {
  const url = route.request().url();
  return url.endsWith('data.json')
    ? route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(playlist) })
    : route.fulfill({ status: 200, contentType: 'audio/mpeg', body: Buffer.alloc(16) });
});

const taken = [];
// masques : tout ce qui dépend de l'heure qui passe
const geMasks = (p) => [p.locator('[data-countdown]'), p.locator('[data-countdown-label]'), p.locator('[data-bar]').first().locator('..')];
const phoneMasks = (p) => [p.locator('[data-seconds]'), p.locator('[data-screen="game"] > div:nth-child(3)')];
const snap = async (page, name, kind) => {
  await page.screenshot({
    path: `${OUT}/${name}.png`, animations: 'disabled', caret: 'hide',
    mask: kind === 'ge' ? geMasks(page) : kind === 'phone' ? phoneMasks(page) : [],
  });
  taken.push(name);
};

try {
  const host = await context.newPage();
  await host.setViewportSize({ width: 1500, height: 900 });
  await host.addInitScript(seedFn, 11);
  await host.addInitScript(() => localStorage.setItem('musicose_mode', 'host'));
  await host.goto(BASE);
  await host.getByPlaceholder('Mot de passe').fill('melbose');
  await host.getByRole('button', { name: 'Valider' }).click();
  // Étape « Pour qui ? » (présente seulement dans les versions qui gèrent les habillages)
  if (await host.getByText('POUR QUI').count().catch(() => 0)) {
    await host.locator(`[data-brand-choice="${BRAND}"]`).click();
    const go = host.getByRole('button', { name: /COMMENCER|CONTINUER|VALIDER/i });
    if (await go.count()) await go.first().click();
  }
  const codeText = await host.locator('text=/CODE · [A-Z]{3}-/').first().textContent();
  const CODE = codeText.match(/[A-Z]{3}-\w+/)[0];
  console.log(`Partie ${CODE} (habillage : ${BRAND})`);
  await host.waitForSelector('text=/CHANSON 1\\/15/');

  const ge = await context.newPage();
  await ge.setViewportSize({ width: 1280, height: 720 });
  await ge.addInitScript(seedFn, 22);
  await ge.goto(`${BASE}/?screen=grand-ecran&code=${CODE}`);
  await ge.waitForSelector(`text=${CODE}`);

  const COLORS = { Alice: '#FF2E93', Bob: '#00E5FF', Cleo: '#2FD27A' };
  const SEEDS = { Alice: 33, Bob: 44, Cleo: 55 };
  const makePlayer = async (pseudo, sid) => {
    const p = await context.newPage();
    await p.setViewportSize({ width: 390, height: 850 });
    await p.addInitScript(seedFn, SEEDS[pseudo]);
    await p.addInitScript(([pseudo, sid, code, color]) => {
      localStorage.setItem('musicose_mode', 'player');
      localStorage.setItem('musicose_session', JSON.stringify({ sessionId: sid, pseudo, gameCode: code, avatarColor: color }));
    }, [pseudo, sid, CODE, COLORS[pseudo]]);
    await p.goto(BASE + (BRAND !== 'ose' ? `/?join=${CODE}&brand=${BRAND}` : ''));
    return p;
  };
  const alice = await makePlayer('Alice', 'sid-a');
  const bob = await makePlayer('Bob', 'sid-b');
  const cleo = await makePlayer('Cleo', 'sid-c');

  // 1. Connexion
  await sleep(500);
  await snap(alice, 'tel-join', 'phone');
  await alice.setViewportSize({ width: 375, height: 667 }); await sleep(250);
  await snap(alice, 'tel-join-small', 'phone');
  await alice.setViewportSize({ width: 390, height: 850 });
  for (const p of [alice, bob, cleo]) await p.getByRole('button', { name: /ENTRER EN SCÈNE/ }).click();
  for (const p of [alice, bob, cleo]) await p.waitForSelector('text=JOUEURS CONNECTÉS');
  await host.waitForSelector('text=3 JOUEUR');
  await sleep(900);
  await snap(ge, 'ge-lobby', 'ge'); await snap(alice, 'tel-waiting', 'phone');

  const clickHost = (name) => host.getByRole('button', { name }).click();
  const next = async (n = 1) => { for (let i = 0; i < n; i++) { await clickHost('▶▶'); await sleep(40); } };
  const announce = async (n) => { await clickHost(new RegExp(`ANNONCER LA MANCHE ${n}`)); await sleep(1900); };
  const start = async () => { await clickHost(/LANCER/); await sleep(1900); };
  const reveal = async () => { await clickHost(/RÉVÉLER LA RÉPONSE/); await sleep(700); };
  const answer = async (p, title, artist) => {
    await p.getByPlaceholder('Titre…').fill(title);
    if (artist !== undefined) await p.getByPlaceholder('Artiste…').fill(artist);
    await p.getByRole('button', { name: /VALIDER/ }).click();
    await sleep(300);
  };

  // 2. Manche 1
  await announce(1); await snap(ge, 'ge-announce1', 'ge');
  await start(); await snap(ge, 'ge-r1', 'ge'); await snap(alice, 'tel-r1', 'phone');
  await alice.getByRole('button', { name: 'Proposition A' }).click();
  await bob.getByRole('button', { name: 'Proposition B' }).click();
  await cleo.getByRole('button', { name: 'Proposition C' }).click();
  await sleep(400);
  await snap(ge, 'ge-r1-answers', 'ge'); await snap(alice, 'tel-r1-choice', 'phone');
  await reveal(); await snap(ge, 'ge-reveal1', 'ge'); await snap(alice, 'tel-reveal1', 'phone'); await snap(bob, 'tel-reveal1-bob', 'phone');
  await next(14);
  await clickHost(/MONTRER LE CLASSEMENT/); await sleep(3800);
  await snap(ge, 'ge-standings1', 'ge'); await snap(alice, 'tel-ranking1', 'phone');

  // 3. Manche 2
  await next(); await sleep(900);
  await snap(ge, 'ge-home2', 'ge');
  await announce(2); await snap(ge, 'ge-announce2', 'ge');
  await start(); await snap(ge, 'ge-r2', 'ge'); await snap(alice, 'tel-r2', 'phone');
  await answer(alice, 'titre 16'); await snap(alice, 'tel-sent2', 'phone');
  await answer(bob, 'mauvais'); await answer(cleo, 'Titre 16');
  await reveal(); await snap(ge, 'ge-reveal2', 'ge'); await snap(alice, 'tel-reveal2', 'phone'); await snap(bob, 'tel-reveal2-bob', 'phone');

  // 4. Manche 3
  await next(15); await sleep(900);
  await snap(ge, 'ge-home3', 'ge');
  await announce(3); await snap(ge, 'ge-announce3', 'ge');
  await start();
  await answer(alice, 'Titre 31', 'Nom31'); await answer(cleo, 'titre 31', 'Prenom31 Nom31');
  await snap(bob, 'tel-r3', 'phone');
  await answer(bob, 'Titre 31', 'inconnu');
  await snap(ge, 'ge-r3', 'ge');
  await reveal(); await snap(ge, 'ge-reveal3', 'ge'); await snap(alice, 'tel-reveal3', 'phone');

  // 5. Manche 4
  await next(25); await sleep(900);
  await snap(ge, 'ge-home4', 'ge');
  await announce(4); await snap(ge, 'ge-announce4', 'ge');
  await start(); await snap(ge, 'ge-r4', 'ge'); await snap(cleo, 'tel-r4', 'phone');
  await answer(alice, 'Titre 56', 'Nom56'); await answer(cleo, 'Titre 56'); await answer(bob, 'zzz', 'yyy');
  await snap(ge, 'ge-r4-answers', 'ge');
  await reveal(); await snap(ge, 'ge-reveal4', 'ge'); await snap(alice, 'tel-reveal4', 'phone'); await snap(bob, 'tel-reveal4-bob', 'phone');

  // 6. Podium
  await next(9);
  await clickHost(/AFFICHER LE PODIUM FINAL/); await sleep(6500);
  await snap(ge, 'ge-podium', 'ge'); await snap(alice, 'tel-podium', 'phone'); await snap(bob, 'tel-podium-bob', 'phone');

  console.log(`${taken.length} captures enregistrées dans ${OUT}`);
} catch (e) {
  console.error('ERREUR :', e);
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}

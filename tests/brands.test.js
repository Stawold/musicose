import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { BRANDS, getBrand, listBrands, DEFAULT_BRAND_ID } from '../src/brands/index.js';
import { joinUrl, parseBrandParam, mapPlayerColor, PLAYER_COLORS } from '../src/gameLogic.js';

test('Ose : habillage identique aux valeurs d’origine (valeurs de référence)', async () => {
  const golden = JSON.parse(readFileSync(new URL('./golden/ose-theme.json', import.meta.url), 'utf8'));
  const legacy = await import('../src/roundThemes.js');
  const cur = JSON.parse(JSON.stringify(legacy.ROUND_THEMES));
  // `onA` (couleur du texte sur la couleur A) est un champ ajouté ; toutes les valeurs d'origine doivent rester identiques
  for (const r of Object.keys(golden.ROUND_THEMES)) for (const [k, v] of Object.entries(golden.ROUND_THEMES[r])) assert.deepEqual(cur[r][k], v, `manche ${r} ${k}`);
});

test('habillage inconnu ou absent : Ose', () => {
  assert.equal(getBrand(undefined).id, DEFAULT_BRAND_ID);
  assert.equal(getBrand('nimporte-quoi').id, 'ose');
});

test('la régie propose Ose, Client Test et Byresta', () => {
  const ids = listBrands().map(b => b.id);
  for (const id of ['ose', 'client-test', 'byresta']) assert.ok(ids.includes(id), id);
});

test('chaque habillage client : 4 manches complètes, couleurs hex, logo présent', () => {
  for (const b of Object.values(BRANDS)) {
    for (const r of [1, 2, 3, 4]) {
      for (const k of ['bg', 'fg', 'a', 'b']) assert.match(b.rounds[r][k], /^#[0-9a-f]{6}$/i, `${b.id} manche ${r} ${k}`);
      assert.ok(b.phone[r].bg, `${b.id} téléphone manche ${r}`);
    }
    assert.equal(b.playerColors.length, 8);
    assert.equal(b.mics.length, 4);
    if (b.logo.image) assert.ok(existsSync(new URL('../public' + b.logo.image, import.meta.url)), `${b.id} : logo introuvable`);
  }
});

test('les motifs et animations des manches ne changent pas d’un habillage à l’autre', () => {
  for (const b of Object.values(BRANDS)) for (const r of [1, 2, 3, 4]) {
    assert.deepEqual(
      { n: b.rounds[r].bars.count, g: b.rounds[r].bars.gap, s: b.rounds[r].bars.seed },
      { n: BRANDS.ose.rounds[r].bars.count, g: BRANDS.ose.rounds[r].bars.gap, s: BRANDS.ose.rounds[r].bars.seed });
  }
});

test('bandeau « CLIENT & MUSIC’OSE »', () => {
  assert.equal(getBrand('client-test').wordmark, "CLIENT TEST & MUSIC'OSE");
});

test('lien de connexion : habillage seulement hors Ose', () => {
  assert.equal(joinUrl('https://x.fr', '/', 'OSE-ABCD'), 'https://x.fr/?join=OSE-ABCD');
  assert.equal(joinUrl('https://x.fr', '/', 'OSE-ABCD', 'ose'), 'https://x.fr/?join=OSE-ABCD');
  assert.equal(joinUrl('https://x.fr', '/', 'OSE-ABCD', 'byresta'), 'https://x.fr/?join=OSE-ABCD&brand=byresta');
  assert.equal(parseBrandParam('?join=OSE-ABCD&brand=byresta'), 'byresta');
  assert.equal(parseBrandParam('?brand=../evil'), null);
});

test('couleur de joueur : même rang dans la palette de l’habillage', () => {
  const pal = getBrand('byresta').playerColors;
  assert.equal(mapPlayerColor(PLAYER_COLORS[3], pal), pal[3]);
  assert.equal(mapPlayerColor(pal[5], pal), pal[5]);
  assert.equal(mapPlayerColor('#123456', pal), pal[0]);
});

test('Byresta : code BYR-XXXX, aucune couleur verte, logo du téléphone, nom de manche 4', async () => {
  const { generateGameCode, isGameCode } = await import('../src/gameLogic.js');
  const { brandIdFromCode } = await import('../src/brands/index.js');
  const b = getBrand('byresta');
  assert.equal(b.codePrefix, 'BYR');
  const code = generateGameCode(Math.random, b.codePrefix);
  assert.match(code, /^BYR-[A-Z2-9]{4}$/);
  assert.ok(isGameCode(code));
  assert.equal(brandIdFromCode(code), 'byresta');
  assert.equal(brandIdFromCode('OSE-ABCD'), null);
  assert.equal(b.lobbyWordmark, 'MADE BY OSE AGENCE');
  assert.equal(b.wordmark, 'BYRESTA & AGENCE OSE');
  assert.equal(b.rounds[4].t2, 'DU BYRESTA');
  assert.equal(b.rounds[4].sub, '(by Ose)');
  assert.ok(existsSync(new URL('../public' + b.logo.emblem, import.meta.url)));
  // « vert » : la composante verte domine nettement les deux autres
  const isGreen = (h) => { const [r, g, bl] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return g > r + 20 && g > bl + 20; };
  const all = [...b.playerColors, ...b.mics.map(m => m.color), ...Object.values(b.result), ...b.base.bars, ...Object.values(b.pills)];
  for (const c of all) assert.ok(!isGreen(c), `couleur verte : ${c}`);
});

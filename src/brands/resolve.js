// Assemble un habillage complet à partir du fichier d'une structure :
// contenu des manches (commun) + couleurs (de la structure, ou déduites de sa charte compacte) + polices + logo.
import { ROUND_STATIC, PHONE_STATIC, RESULT_COLORS } from '../roundContent.js';
import { deriveColors } from './derive.js';
import { isHex6 } from './color.js';

const ROUNDS = [1, 2, 3, 4];

export function resolveBrand(def) {
  const d = def.palette ? deriveColors(def.palette) : {};
  const rounds = {}; const phone = {};
  for (const n of ROUNDS) {
    const colors = { ...(d.rounds && d.rounds[n]), ...(def.rounds && def.rounds[n]) };
    rounds[n] = { ...ROUND_STATIC[n], ...colors, bars: { ...ROUND_STATIC[n].bars, ...colors.bars } };
    phone[n] = { ...PHONE_STATIC[n], ...(d.phone && d.phone[n]), ...(def.phone && def.phone[n]) };
  }
  const shortName = def.shortName || def.name;
  const wordmark = def.wordmark || (def.poweredBy ? `${shortName} & ${def.poweredBy}` : shortName);
  return {
    id: def.id,
    label: def.label || def.name,
    name: def.name,
    shortName,
    wordmark,
    title: def.title || (def.poweredBy ? `${def.name} & ${def.poweredBy}` : def.name),
    logo: def.logo || { letters: shortName },
    poweredBy: def.poweredBy || null,
    fonts: def.fonts,
    loadFonts: def.loadFonts || null,
    base: { ...(d.base || {}), ...(def.base || {}) },
    pills: { ...(d.pills || {}), ...(def.pills || {}) },
    rounds,
    phone,
    mics: def.mics || d.mics,
    playerColors: def.playerColors || d.playerColors,
    result: { ...RESULT_COLORS, ...(def.result || {}) },
    codePrefix: def.codePrefix || 'OSE',
    lobbyWordmark: def.lobbyWordmark || wordmark,
    tagline: def.tagline || (def.poweredBy ? `& ${def.poweredBy}` : null),
    tips: def.tips || null,
  };
}

// Liste les problèmes d'un habillage résolu (vide = correct). Utilisé par les tests.
export function validateBrand(b) {
  const problems = [];
  const need = (cond, msg) => { if (!cond) problems.push(msg); };
  need(b.id && /^[a-z0-9-]+$/.test(b.id), 'identifiant : lettres minuscules, chiffres et tirets');
  need(b.label, 'label manquant'); need(b.name, 'name manquant'); need(b.wordmark, 'wordmark manquant');
  need(b.fonts && b.fonts.display && b.fonts.mono, 'polices display et mono manquantes');
  need(b.logo && (b.logo.letters || b.logo.image || b.logo.text), 'logo manquant');
  for (const k of ['bg', 'fg', 'a', 'b', 'onA']) need(isHex6(b.base[k]), `base.${k} : hex à 6 chiffres attendu`);
  need(Array.isArray(b.base.bars) && b.base.bars.length === 4 && b.base.bars.every(isHex6), 'base.bars : 4 couleurs hex');
  need(typeof b.base.sun === 'string' && b.base.sun, 'base.sun manquant');
  for (const n of ROUNDS) {
    for (const k of ['bg', 'fg', 'a', 'b', 'onA']) need(isHex6(b.rounds[n][k]), `manche ${n} : ${k} (hex à 6 chiffres attendu)`);
    for (const k of ['gridA', 'gridB', 'panel', 'sun', 'annGrid']) need(typeof b.rounds[n][k] === 'string' && b.rounds[n][k], `manche ${n} : ${k} manquant`);
    need(b.rounds[n].bars.fill && b.rounds[n].bars.glow, `manche ${n} : bars.fill / bars.glow manquants`);
    for (const k of ['bg', 'fg', 'a', 'b', 'btnFg']) need(isHex6(b.phone[n][k]), `téléphone manche ${n} : ${k} (hex à 6 chiffres attendu)`);
    need(isHex6(b.pills[n]), `pastille ${n} : hex attendu`);
  }
  need(Array.isArray(b.mics) && b.mics.length === 4 && b.mics.every(m => isHex6(m.color) && m.letter), '4 micros avec lettre et couleur');
  need(Array.isArray(b.playerColors) && b.playerColors.length === 8 && b.playerColors.every(isHex6), '8 couleurs de joueurs');
  return problems;
}

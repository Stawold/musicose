// Habillage visuel des 4 manches du grand écran (d'après les maquettes Claude Design v2)
// et textes des écrans de transition. Les durées viennent de ROUND_CONFIG : une seule source de vérité.
import { ROUND_CONFIG } from "./gameLogic.js";
import { ROUND_STATIC } from "./roundContent.js";
import { getBrand } from "./brands/index.js";


// Valeurs historiques (habillage Ose). Les écrans lisent l'habillage de la session via useBrand() ;
// ces exports restent pour les tests et pour tout code qui veut explicitement l'apparence Ose.
const OSE = getBrand('ose');
export const ROUND_THEMES = OSE.rounds;

export const roundSeconds = (round) => ROUND_CONFIG[round].seconds;

// Générateur pseudo-aléatoire déterministe des maquettes (durées d'animation des barres)
export const rnd = (i) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;

// Barres d'égaliseur : nombre, hauteur, durée et décalage d'animation.
export const buildBars = (round) => {
  const t = ROUND_STATIC[round].bars;
  return Array.from({ length: t.count }, (_, i) => ({
    h: t.heights ? t.heights[i % t.heights.length] : 100,
    dur: (t.min + rnd(i + t.seed) * t.rng).toFixed(2),
    delay: (-rnd(i + t.seed + 7) * 2).toFixed(2),
  }));
};

// Manche 4 : les barres de son s'éteignent une à une, dans un ordre aléatoire, pendant le décompte.
// Ordre d'extinction (mélange déterministe : le même pour toutes les machines, différent à chaque chanson).
export const barVanishOrder = (n, seed = 0) =>
  Array.from({ length: n }, (_, i) => i).sort((a, b) => rnd(a * 7.31 + seed * 3.17 + 1) - rnd(b * 7.31 + seed * 3.17 + 1));

// Nombre de barres éteintes après `elapsed` secondes sur `total` (toutes éteintes à la fin du décompte).
export const vanishedBars = (n, elapsed, total) =>
  total > 0 ? Math.max(0, Math.min(n, Math.floor((elapsed / total) * n))) : 0;

export const formatSeconds = (s) => (typeof s === 'number' && !Number.isNaN(s) ? `${s.toFixed(1).replace('.', ',')} s` : '');

// ── Valeurs historiques de l'accueil et des téléphones (habillage Ose) ─────
export const BASE_THEME = OSE.base;
export const PILL_COLORS = OSE.pills;
export const PHONE_THEMES = OSE.phone;
export { RESULT_COLORS } from "./roundContent.js";

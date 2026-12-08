// Décline une charte graphique compacte en habillage complet (accueil, 4 manches grand écran, 4 manches téléphone).
// Une structure donne 4 couleurs : fond, texte, couleur principale, couleur secondaire.
// Les motifs (soleil rayé, grille, barres, effets de passage) et les animations restent ceux de Music'Ose :
// seules les couleurs changent. Chaque valeur déduite peut être remplacée à la main dans le fichier de la structure.
import { alpha, mix, textOn, rotateHue } from './color.js';

export function deriveColors({ bg, fg, primary, secondary, tertiary: tertiaryColor }) {
  const tertiary = tertiaryColor || rotateHue(secondary, 150);
  const dark = (t) => mix(bg, '#000000', t);
  const muted = mix(fg, bg, 0.55);

  const r2bg = dark(0.78);
  const r3bg = mix(dark(0.15), primary, 0.12);
  const r4bg = dark(0.88);

  const round = (c, extra) => ({ ...c, onA: textOn(c.a), ...extra });

  const rounds = {
    1: round({ bg, fg, a: primary, b: secondary }, {
      gridA: alpha(secondary, 0.45), gridB: alpha(primary, 0.45), sunOp: 0.9, panel: alpha(bg, 0.88),
      bars: { fill: `linear-gradient(0deg,${primary},${secondary})`, glow: alpha(secondary, 0.5) },
      sun: `linear-gradient(${secondary},${primary})`, annGrid: alpha(secondary, 0.4),
    }),
    2: round({ bg: r2bg, fg, a: muted, b: fg }, {
      gridA: alpha(fg, 0.18), gridB: alpha(muted, 0.22), sunOp: 0.35, panel: alpha(r2bg, 0.9),
      bars: { fill: fg, glow: alpha(fg, 0.35) },
      sun: `linear-gradient(${fg},${muted})`, annGrid: alpha(fg, 0.14),
    }),
    3: round({ bg: r3bg, fg, a: secondary, b: primary }, {
      gridA: alpha(primary, 0.45), gridB: alpha(secondary, 0.45), sunOp: 0.85, panel: alpha(r3bg, 0.85),
      bars: { fill: `linear-gradient(0deg,${primary},${secondary})`, glow: alpha(primary, 0.6) },
      sun: `linear-gradient(${secondary},${primary})`, annGrid: alpha(primary, 0.4),
    }),
    4: round({ bg: r4bg, fg, a: primary, b: fg }, {
      gridA: alpha(primary, 0.5), gridB: alpha(fg, 0.18), sunOp: 0.8, panel: alpha(r4bg, 0.9),
      bars: { fill: primary, glow: alpha(primary, 0.5) },
      sun: `linear-gradient(${primary},${mix(primary, '#000000', 0.75)})`, annGrid: alpha(primary, 0.45),
    }),
  };

  const phone = {
    1: { bg, fg, a: primary, b: secondary, grid: alpha(secondary, 0.45), sunOp: 0.9, btnFg: textOn(primary) },
    2: { bg: r2bg, fg, a: fg, b: muted, grid: alpha(fg, 0.14), sunOp: 0.3, btnFg: textOn(fg) },
    3: { bg: r3bg, fg, a: secondary, b: primary, grid: alpha(primary, 0.45), sunOp: 0.85, btnFg: textOn(secondary) },
    4: { bg: r4bg, fg, a: primary, b: fg, grid: alpha(primary, 0.5), sunOp: 0.8, btnFg: textOn(primary) },
  };

  const base = {
    bg: dark(0.35), fg, a: primary, b: secondary, onA: textOn(primary), grid: alpha(fg, 0.22),
    sun: `linear-gradient(${secondary},${mix(secondary, primary, 0.5)} 45%,${primary} 70%,${tertiary})`,
    bars: [secondary, mix(primary, secondary, 0.35), primary, tertiary],
  };

  return {
    base, rounds, phone,
    pills: { 1: secondary, 2: fg, 3: tertiary, 4: primary },
    mics: ['A', 'B', 'C', 'D'].map((letter, i) => ({ letter, label: `Micro ${letter}`, color: [secondary, primary, fg, tertiary][i] })),
    playerColors: Array.from({ length: 8 }, (_, i) => rotateHue(primary, i * 45, { sat: 0.72, light: 0.58 })),
  };
}

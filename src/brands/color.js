// Petits outils de couleur (hex à 6 chiffres) pour décliner une charte graphique.
export const isHex6 = (c) => typeof c === 'string' && /^#[0-9A-Fa-f]{6}$/.test(c);

export const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const rgbToHex = ([r, g, b]) =>
  '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();

// rgba(r,g,b,a) à partir d'un hex
export const alpha = (hex, a) => { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; };

// Mélange : t = 0 → c1, t = 1 → c2
export const mix = (c1, c2, t) => {
  const A = hexToRgb(c1); const B = hexToRgb(c2);
  return rgbToHex(A.map((v, i) => v + (B[i] - v) * t));
};

export const luminance = (hex) => {
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

// Rapport de contraste WCAG entre deux couleurs (1 à 21)
export const contrastRatio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Couleur de texte la plus lisible sur un fond donné
export const textOn = (bg, dark = '#0A0A0D', light = '#FFFFFF') =>
  contrastRatio(bg, light) >= contrastRatio(bg, dark) ? light : dark;

export const rgbToHsl = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b); const min = Math.min(r, g, b);
  let h = 0; let s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
};
export const hslToRgb = ([h, s, l]) => {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s; const x = c * (1 - Math.abs(((h / 60) % 2) - 1)); const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
};

// Décale la teinte (en degrés) en gardant une couleur vive, lisible sur fond sombre
export const rotateHue = (hex, deg, { sat, light } = {}) => {
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  return rgbToHex(hslToRgb([h + deg, sat ?? Math.max(s, 0.6), light ?? Math.min(Math.max(l, 0.5), 0.62)]));
};

// Distance entre deux couleurs (0 à ~441) : sert à vérifier que des couleurs sont bien distinctes
export const colorDistance = (a, b) => {
  const A = hexToRgb(a); const B = hexToRgb(b);
  return Math.sqrt(A.reduce((acc, v, i) => acc + (v - B[i]) ** 2, 0));
};

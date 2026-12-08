// Variables CSS publiées sur la racine du grand écran et des téléphones.
// Les polices s'utilisent via var(--brand-font-display) / var(--brand-font-mono) ; les couleurs sont aussi disponibles
// (--brand-*) pour tout style écrit en CSS. Les écrans, eux, lisent l'habillage complet via useBrand().
export function brandCssVars(brand) {
  const v = {
    '--brand-font-display': brand.fonts.display,
    '--brand-font-mono': brand.fonts.mono,
    '--brand-bg': brand.base.bg,
    '--brand-fg': brand.base.fg,
    '--brand-primary': brand.base.a,
    '--brand-secondary': brand.base.b,
  };
  for (const n of [1, 2, 3, 4]) {
    const r = brand.rounds[n];
    v[`--brand-r${n}-bg`] = r.bg; v[`--brand-r${n}-fg`] = r.fg; v[`--brand-r${n}-a`] = r.a; v[`--brand-r${n}-b`] = r.b;
  }
  return v;
}

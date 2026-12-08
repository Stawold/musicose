// Habillage Byresta (restaurant & bar-tapas à Boé). Éléments relevés sur byresta.com :
// logo rouge, rouge #AD1E2A, blanc, noir ; titres en Oswald 800, texte en Roboto.
export default {
  id: 'byresta',
  label: 'Byresta',
  name: 'Byresta',
  shortName: 'BYRESTA',          // bandeaux : « BYRESTA & MUSIC'OSE »
  poweredBy: "MUSIC'OSE",
  logo: { image: '/brands/byresta/logo.png', alt: 'Byresta', text: 'BYRESTA' },

  fonts: {
    display: "'Oswald', 'Impact', sans-serif",
    mono: "'Roboto Mono', ui-monospace, monospace",
  },
  loadFonts: () => Promise.all([
    import('@fontsource/oswald/latin-500.css'),
    import('@fontsource/oswald/latin-700.css'),
    import('@fontsource/roboto-mono/latin-400.css'),
    import('@fontsource/roboto-mono/latin-500.css'),
  ]),

  // Noir, blanc, rouge Byresta ; secondaire = rouge clair du site (#D39999 rosé) pour les contrastes sur fond noir
  palette: { bg: '#0A0A0A', fg: '#FFFFFF', primary: '#AD1E2A', secondary: '#E8B4B8' },
};

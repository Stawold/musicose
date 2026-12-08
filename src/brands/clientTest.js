// Habillage de TEST : couleurs, polices et logo volontairement très différents d'Ose, en attendant une vraie charte.
// Pour créer l'habillage d'un vrai client : copier ce fichier, changer l'identifiant, les noms, les 4 couleurs de
// `palette`, les polices et le logo, puis l'ajouter dans src/brands/index.js. (Voir le README.)
export default {
  id: 'client-test',
  label: 'Client Test',          // nom affiché dans la régie, à la question « Pour qui ? »
  name: 'Client Test',
  shortName: 'CLIENT TEST',      // texte des bandeaux : « CLIENT TEST & MUSIC'OSE »
  poweredBy: "MUSIC'OSE",
  logo: { image: '/brands/client-test/logo.svg', alt: 'Client Test', text: 'CLIENT TEST' },

  fonts: {
    display: "'Rubik', 'Impact', sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace",
  },
  // Chargées seulement quand cet habillage est utilisé
  loadFonts: () => Promise.all([
    import('@fontsource/rubik/latin-500.css'),
    import('@fontsource/rubik/latin-800.css'),
    import('@fontsource/ibm-plex-mono/latin-400.css'),
    import('@fontsource/ibm-plex-mono/latin-500.css'),
  ]),

  // La charte en 4 couleurs : toutes les ambiances (accueil, manches 1 à 4, téléphones) en sont déduites.
  palette: { bg: '#0B3D2E', fg: '#FFF8E7', primary: '#FF7A00', secondary: '#00C2A8' },

  // Exemple de remplacement à la main d'une couleur déduite : la manche 2 en bleu nuit.
  rounds: {
    2: { bg: '#102A43', panel: 'rgba(16,42,67,.9)' },
  },
  phone: {
    2: { bg: '#102A43' },
  },
};

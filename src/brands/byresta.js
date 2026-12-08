// Habillage Byresta (restaurant & bar-tapas à Boé). Éléments relevés sur byresta.com :
// logo rouge, rouge #AD1E2A, blanc, noir ; titres en Oswald, texte en Roboto.
// Pas de vert : tout est décliné en nuances de rouge / rose, blanc et noir.
export default {
  id: 'byresta',
  label: 'Byresta',
  name: 'Byresta',
  shortName: 'BYRESTA',
  poweredBy: "MUSIC'OSE",                    // nom du jeu : affiché à l'accueil (« & MUSIC'OSE » sous le logo)
  codePrefix: 'BYR',                         // code de partie BYR-XXXX
  wordmark: 'BYRESTA & AGENCE OSE',          // en haut à droite, pendant la partie (grand écran et téléphones)
  lobbyWordmark: 'MADE BY OSE AGENCE',       // en haut à droite de la salle d'attente
  tagline: '& AGENCE OSE',                   // sous le nom, en haut à gauche des téléphones
  logo: {
    image: '/brands/byresta/logo.png',       // grand écran
    emblem: '/brands/byresta/emblem.png',    // médaillon, en haut à gauche des téléphones
    alt: 'Byresta', text: 'BYRESTA',
  },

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

  // Noir, blanc, rouge Byresta, rose et corail (3 teintes de rouge, aucun vert)
  palette: { bg: '#0A0A0A', fg: '#FFFFFF', primary: '#AD1E2A', secondary: '#E8B4B8', tertiary: '#F26B76' },

  // Couleurs des 8 joueurs : blanc, rose, rouges, gris
  playerColors: ['#FFFFFF', '#E8B4B8', '#F26B76', '#D1202F', '#AD1E2A', '#FFB3A7', '#C4C4C4', '#8C1620'],
  // Résultat d'une réponse (téléphone) : blanc = juste, rose = partiel, rouge vif = raté
  result: { parfait: '#FFFFFF', partiel: '#E8B4B8', rate: '#F2303F' },

  rounds: {
    4: { label: 'LE BATTLE ROYAL DU BYRESTA', t1: 'BATTLE ROYAL', t2: 'DU BYRESTA', sub: '(by Ose)', phoneName: 'LE BATTLE ROYAL DU BYRESTA' },
  },
};

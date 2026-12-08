// Habillage « Ose Agence » : l'apparence historique de Music'Ose. Ces valeurs ne doivent pas changer
// (un test les compare à tests/golden/ose-theme.json).
export default {
  id: 'ose',
  label: 'Ose Agence',
  name: "Music'Ose",
  shortName: "MUSIC'OSE",
  wordmark: "MUSIC'OSE",            // texte des bandeaux
  title: "Music'Ose",               // titre de l'onglet
  logo: { letters: "MUSIC'OSE" },   // logo animé de l'accueil (lettres qui dansent)
  poweredBy: null,
  fonts: {
    display: "'Tektur', 'Impact', sans-serif",
    mono: "'DM Mono', ui-monospace, monospace",
  },
  // Polices déjà chargées par src/styles/grandEcran.css
  loadFonts: null,

  base: {
    bg: '#0E0B1F', fg: '#F4EBD9', a: '#FF2E93', b: '#FFC933', onA: '#FFFFFF',
    grid: 'rgba(244,235,217,.22)', sun: 'linear-gradient(#FFC933,#FF5A4E 45%,#FF2E93 70%,#00E5FF)',
    bars: ['#FFC933', '#FF5A4E', '#FF2E93', '#00E5FF'],
  },
  pills: { 1: '#FFC933', 2: '#F4EBD9', 3: '#00E5FF', 4: '#E10600' },

  rounds: {
    1: {
      bg: '#1B2A6B', fg: '#FFF3D6', a: '#FF5A4E', b: '#FFC933', onA: '#FFFFFF',
      gridA: 'rgba(255,201,51,.45)', gridB: 'rgba(255,90,78,.45)', sunOp: 0.9, panel: 'rgba(27,42,107,.88)',
      bars: { fill: 'linear-gradient(0deg,#FF5A4E,#FFC933)', glow: 'rgba(255,201,51,.5)' },
      sun: 'linear-gradient(#FFC933,#FF5A4E)', annGrid: 'rgba(255,201,51,.4)',
    },
    2: {
      bg: '#0A0A0D', fg: '#F4EBD9', a: '#8A8A8F', b: '#F4EBD9', onA: '#FFFFFF',
      gridA: 'rgba(244,235,217,.18)', gridB: 'rgba(138,138,143,.22)', sunOp: 0.35, panel: 'rgba(10,10,13,.9)',
      bars: { fill: '#F4EBD9', glow: 'rgba(244,235,217,.35)' },
      sun: 'linear-gradient(#F4EBD9,#8A8A8F)', annGrid: 'rgba(244,235,217,.14)',
    },
    3: {
      bg: '#140A3C', fg: '#EAF4FF', a: '#FF2E93', b: '#00E5FF', onA: '#FFFFFF',
      gridA: 'rgba(0,229,255,.45)', gridB: 'rgba(255,46,147,.45)', sunOp: 0.85, panel: 'rgba(20,10,60,.85)',
      bars: { fill: 'linear-gradient(0deg,#00E5FF,#FF2E93)', glow: 'rgba(0,229,255,.6)' },
      sun: 'linear-gradient(#FF2E93,#00E5FF)', annGrid: 'rgba(0,229,255,.4)',
    },
    4: {
      bg: '#0A0A0A', fg: '#F4EBD9', a: '#E10600', b: '#F4EBD9', onA: '#FFFFFF',
      gridA: 'rgba(225,6,0,.5)', gridB: 'rgba(244,235,217,.18)', sunOp: 0.8, panel: 'rgba(10,10,10,.9)',
      bars: { fill: '#E10600', glow: 'rgba(225,6,0,.5)' },
      sun: 'linear-gradient(#E10600,#5a0200)', annGrid: 'rgba(225,6,0,.45)',
    },
  },

  phone: {
    1: { bg: '#1B2A6B', fg: '#FFF3D6', a: '#FF5A4E', b: '#FFC933', grid: 'rgba(255,201,51,.45)', sunOp: 0.9, btnFg: '#FFF3D6' },
    2: { bg: '#0A0A0D', fg: '#F4EBD9', a: '#F4EBD9', b: '#8A8A8F', grid: 'rgba(244,235,217,.14)', sunOp: 0.3, btnFg: '#0A0A0D' },
    3: { bg: '#140A3C', fg: '#EAF4FF', a: '#FF2E93', b: '#00E5FF', grid: 'rgba(0,229,255,.45)', sunOp: 0.85, btnFg: '#FFFFFF' },
    4: { bg: '#0A0A0A', fg: '#F4EBD9', a: '#E10600', b: '#F4EBD9', grid: 'rgba(225,6,0,.5)', sunOp: 0.8, btnFg: '#F4EBD9' },
  },

  mics: [
    { letter: 'A', label: 'JAUNE', color: '#FFC933' },
    { letter: 'B', label: 'CORAIL', color: '#FF5A4E' },
    { letter: 'C', label: 'CRÈME', color: '#FFF3D6' },
    { letter: 'D', label: 'BLEU', color: '#8FB0FF' },
  ],
  playerColors: ['#FFC933', '#FF5A4E', '#FF2E93', '#00E5FF', '#8FB0FF', '#2FD27A', '#B14BFF', '#FFF3D6'],
  tips: null,   // null : messages défilants par défaut (src/tips.js)
};

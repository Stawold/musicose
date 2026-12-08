// Contenu des manches qui ne dépend PAS de la structure (textes, durées, géométrie des animations).
// Les couleurs viennent de l'habillage choisi (voir src/brands). Les durées viennent de ROUND_CONFIG.
export const ROUND_STATIC = {
  1: {
    label: 'CHANSONS EN RAFALE', t1: 'CHANSONS', t2: 'EN RAFALE',
    bars: { count: 40, min: 0.7, rng: 0.5, gap: 6, seed: 10 },
    pts: '1 PT + BONUS +1',
    tiles: [{ v: '30 S', l: 'POUR RÉPONDRE' }, { v: '1 PT', l: 'BONNE RÉPONSE' }, { v: '+1', l: 'LE PLUS RAPIDE' }],
  },
  2: {
    label: 'LE FOCUS', t1: 'LE', t2: 'FOCUS',
    bars: { count: 7, min: 2.4, rng: 1.6, gap: 22, seed: 20, heights: [40, 70, 90, 100, 85, 65, 45] },
    pts: 'TITRE SEUL · 2 PTS + BONUS +1',
    tiles: [{ v: '30 S', l: 'POUR RÉPONDRE' }, { v: '2 PTS', l: 'TITRE TROUVÉ' }, { v: '+1', l: 'LE PLUS RAPIDE' }],
  },
  3: {
    label: 'FAST AND MUSICOUS', t1: 'FAST AND', t2: 'MUSICOUS',
    bars: { count: 40, min: 0.7, rng: 0.4, gap: 6, seed: 50 },
    pts: '3 PTS / 1 PT + BONUS +3/+2/+1',
    tiles: [{ v: '45 S', l: 'POUR RÉPONDRE' }, { v: '3 PTS', l: 'TITRE + ARTISTE' }, { v: '1 PT', l: 'L’UN DES DEUX' }, { v: '+3 +2 +1', l: 'LES 3 PLUS RAPIDES' }],
  },
  4: {
    label: "LE BATTLE ROYAL D'OSE", t1: 'BATTLE ROYAL', t2: "D'OSE",
    bars: { count: 16, min: 1.0, rng: 0.5, gap: 10, seed: 90 },
    pts: '5 PTS / 2 PTS · ÉLIMINATION',
    tiles: [{ v: '45 S', l: 'POUR RÉPONDRE', s: 'MUSIQUE COUPÉE À 30 S' }, { v: '5 PTS', l: 'TITRE + ARTISTE' }, { v: '2 PTS', l: 'L’UN DES DEUX' }, { v: 'ÉLIMINÉ', l: 'SI TOUT EST FAUX' }],
  },
};

// Animation de l'égaliseur sur téléphone : nombre de barres et vitesse
export const PHONE_STATIC = {
  1: { eqN: 9, spd: 1.2 },
  2: { eqN: 5, spd: 2.6 },
  3: { eqN: 9, spd: 0.9 },
  4: { eqN: 9, spd: 1.4 },
};

// Couleurs « de sens » (résultat d'une réponse) : identiques pour toutes les structures
export const RESULT_COLORS = { parfait: '#2FD27A', partiel: '#FF9F1C', rate: '#FF3B3B' };

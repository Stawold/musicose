// Registre des habillages. Pour ajouter une structure : créer son fichier dans ce dossier et l'ajouter à DEFS.
import ose from './ose.js';
import clientTest from './clientTest.js';
import byresta from './byresta.js';
import { resolveBrand } from './resolve.js';

export const DEFAULT_BRAND_ID = 'ose';
const DEFS = [ose, clientTest, byresta];

export const BRANDS = Object.fromEntries(DEFS.map(d => [d.id, resolveBrand(d)]));

// Identifiant inconnu ou absent : Ose
export const getBrand = (id) => BRANDS[id] || BRANDS[DEFAULT_BRAND_ID];

// Habillage annoncé par le préfixe du code (BYR-XXXX) ; null pour OSE-XXXX (ou inconnu)
export const brandIdFromCode = (code) => {
  const p = String(code || '').trim().toUpperCase().slice(0, 3);
  const d = DEFS.find(x => x.codePrefix && x.codePrefix !== 'OSE' && x.codePrefix === p);
  return d ? d.id : null;
};

// Pour la régie : question « Pour qui ? »
export const listBrands = () => DEFS.map(d => ({ id: d.id, label: d.label || d.name }));

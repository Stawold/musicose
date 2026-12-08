import React, { createContext, useContext, useEffect, useMemo } from "react";
import { getBrand, DEFAULT_BRAND_ID } from "./index.js";
import { brandCssVars } from "./cssVars.js";

// Habillage de la session, pour le grand écran et les téléphones (la console hôte reste aux couleurs Ose).
const BrandContext = createContext(getBrand(DEFAULT_BRAND_ID));

export const useBrand = () => useContext(BrandContext);

export function BrandProvider({ brandId, children }) {
  const brand = useMemo(() => getBrand(brandId), [brandId]);

  useEffect(() => {
    let cancelled = false;
    // Polices propres à la structure : téléchargées seulement quand elle est utilisée
    if (brand.loadFonts) brand.loadFonts().catch(() => { /* polices de secours */ });
    const prevTitle = document.title;
    const prevBg = document.body.style.backgroundColor;
    document.title = brand.title;
    // Hors Ose, le fond de page (visible en cas de rebond / sous la barre du navigateur) suit la charte
    if (brand.id !== DEFAULT_BRAND_ID) document.body.style.backgroundColor = brand.base.bg;
    return () => { cancelled = true; document.title = prevTitle; document.body.style.backgroundColor = prevBg; };
  }, [brand]);

  return (
    <BrandContext.Provider value={brand}>
      <div data-brand={brand.id} style={{ display: 'contents', ...brandCssVars(brand) }}>{children}</div>
    </BrandContext.Provider>
  );
}

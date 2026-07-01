import React, { createContext, useContext, useState } from 'react';
import { BrandKit, BrandContextType } from '../types/brand.types';

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [brandKit, setBrandKit] = useState<BrandKit | null>(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem('brandKit');
    return saved ? JSON.parse(saved) : null;
  });

  const updateBrandKit = (newBrand: BrandKit) => {
    setBrandKit(newBrand);
    localStorage.setItem('brandKit', JSON.stringify(newBrand));
  };

  const applyBrandToContent = (content: any) => {
    if (!brandKit) return content;
    // Apply brand colors, fonts, etc. to content
    return {
      ...content,
      colors: brandKit.colors,
      fonts: brandKit.fonts,
      logo: brandKit.logo,
    };
  };

  return (
    <BrandContext.Provider value={{ brandKit, updateBrandKit, applyBrandToContent }}>
      {children}
    </BrandContext.Provider>
  );
};

export const useBrand = () => {
  const context = useContext(BrandContext);
  if (context === undefined) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
};
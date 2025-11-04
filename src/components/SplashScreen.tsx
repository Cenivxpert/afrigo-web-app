import React from 'react';
import { Logo } from './Logo';

export function SplashScreen() {
  return (
    <div className="w-full h-full bg-[#FAF5EF] flex flex-col items-center justify-center">
      <Logo size="lg" variant="color" />
      <p className="mt-6 text-[#6E6E6E] text-base">L'Afrique, livrée chez vous.</p>
    </div>
  );
}

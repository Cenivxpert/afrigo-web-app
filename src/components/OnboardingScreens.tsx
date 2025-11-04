import React, { useState } from 'react';

interface OnboardingScreensProps {
  onComplete?: () => void;
}

export function OnboardingScreens({ onComplete }: OnboardingScreensProps) {
  const [currentScreen, setCurrentScreen] = useState(0);

  const screens = [
    {
      emoji: '🍽️',
      title: "Savourez l'Afrique",
      description: "Découvrez les meilleurs restaurants africains de Marrakech, livrés directement chez vous",
      color: "#F16529"
    },
    {
      emoji: '🛒',
      title: "Courses & Plus",
      description: "Commandez vos courses, médicaments et bien plus encore en quelques clics",
      color: "#F75C3C"
    },
    {
      emoji: '⚡',
      title: "Livraison Express",
      description: "Suivi en temps réel et livraison rapide pour tous vos besoins",
      color: "#F16529"
    }
  ];

  const handleNext = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    } else {
      onComplete?.();
    }
  };

  const screen = screens[currentScreen];

  return (
    <div className="w-full h-full bg-white flex flex-col justify-between">
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <div
          className="w-32 h-32 rounded-full flex items-center justify-center mb-8"
          style={{ backgroundColor: `${screen.color}20` }}
        >
          <span className="text-6xl">{screen.emoji}</span>
        </div>

        <h2 className="text-2xl font-bold text-[#2B2B2B] text-center mb-4">
          {screen.title}
        </h2>

        <p className="text-base text-[#6E6E6E] text-center max-w-80 leading-6">
          {screen.description}
        </p>
      </div>

      <div className="px-8 pb-12">
        <div className="flex justify-center gap-2 mb-8">
          {screens.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentScreen
                  ? 'w-8 bg-[#F16529]'
                  : 'w-2 bg-[#F1652933]'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-[#F16529] h-14 rounded-4xl flex items-center justify-center gap-2 shadow-md hover:bg-[#E54F1F] transition-colors"
        >
          <span className="text-white font-semibold text-lg">
            {currentScreen < screens.length - 1 ? "Suivant" : "Commencer"}
          </span>
          <span className="text-white">→</span>
        </button>
      </div>
    </div>
  );
}

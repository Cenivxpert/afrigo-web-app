import React from 'react';

interface ProfileScreenProps {
  onBack?: () => void;
}

export function ProfileScreen({ onBack }: ProfileScreenProps) {
  const menuItems = [
    { emoji: '👤', title: 'Informations personnelles' },
    { emoji: '📍', title: 'Mes adresses' },
    { emoji: '💳', title: 'Paiement' },
    { emoji: '⏱️', title: 'Historique' },
    { emoji: '❓', title: 'Aide' },
  ];

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-4 border-b border-gray-300">
        <button onClick={onBack} className="text-[#2B2B2B] text-2xl">←</button>
        <h1 className="text-xl font-semibold text-[#2B2B2B] flex-1">Profil</h1>
        <div className="w-6" />
      </div>

      {/* Profile Header */}
      <div className="text-center py-8 border-b border-gray-200">
        <div className="w-24 h-24 bg-[#FAF5EF] rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">👤</span>
        </div>
        <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1">Utilisateur AfriGo</h2>
        <p className="text-base text-gray-700">utilisateur@afrigo.com</p>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center justify-between py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-base text-[#2B2B2B]">{item.title}</span>
            </div>
            <span className="text-gray-600">→</span>
          </button>
        ))}

        <button className="w-full flex items-center gap-4 py-4 mt-5 hover:bg-gray-50 transition-colors">
          <span className="text-2xl">🚪</span>
          <span className="text-base font-semibold text-red-600">Déconnexion</span>
        </button>
      </div>
    </div>
  );
}

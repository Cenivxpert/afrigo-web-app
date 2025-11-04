import React, { useState } from 'react';

interface RestaurantScreenProps {
  restaurant: any;
  onBack?: () => void;
  onViewCart?: () => void;
}

export function RestaurantScreen({ restaurant, onBack, onViewCart }: RestaurantScreenProps) {
  const [activeTab, setActiveTab] = useState('Top des ventes');

  const menuTabs = ['Top des ventes', 'Offres Exclusives', 'Nouveautés'];

  const topItems = [
    { 
      id: 1, 
      name: 'Best Of™ Big Tasty™', 
      price: '79,00 MAD'
    },
    { 
      id: 2, 
      name: 'Best Of™ Big Mac™', 
      price: '64,00 MAD'
    },
    { 
      id: 3, 
      name: 'Menu Duo Mac™', 
      price: '95,00 MAD'
    },
  ];

  const exclusiveOffers = [
    { 
      id: 1, 
      name: 'Menu Duo Big Mac™', 
      price: '95,00 MAD',
      popular: '10k+ l\'ont commandé'
    },
    { 
      id: 2, 
      name: 'Menu Duo Mixte', 
      price: '95,00 MAD'
    },
    { 
      id: 3, 
      name: 'Menu Duo Filet-o-Fish™', 
      price: '82,00 MAD'
    },
    { 
      id: 4, 
      name: 'Menu Big Mac™ + Chicken ...', 
      price: '80,00 MAD'
    },
  ];

  const currentItems = activeTab === 'Offres Exclusives' ? exclusiveOffers : topItems;

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      {/* Hero Section */}
      <div className="relative h-52 bg-orange-500 flex-shrink-0">
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-10">
          <button
            onClick={onBack}
            className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
          >
            ←
          </button>
          <div className="flex gap-3">
            <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:shadow-lg transition-shadow">
              🔍
            </button>
            <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:shadow-lg transition-shadow">
              ♡
            </button>
            <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:shadow-lg transition-shadow">
              ⋯
            </button>
          </div>
        </div>

        {/* Restaurant Logo */}
        <div className="absolute -bottom-10 left-5">
          <div className="w-20 h-20 rounded-lg bg-red-600 border-4 border-white flex items-center justify-center shadow-lg">
            <span className="text-2xl">🍔</span>
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="px-5 pt-14 pb-4">
        <h1 className="text-2xl font-black text-[#2B2B2B] mb-1">{restaurant?.name || 'McDonald\'s®'}</h1>
        {restaurant?.subtitle && (
          <p className="text-sm text-gray-600 mb-3">{restaurant.subtitle}</p>
        )}

        <div className="flex items-center gap-1.5 mb-3">
          <span>⭐</span>
          <span className="text-sm font-semibold text-[#2B2B2B]">Les mieux notés</span>
          <span>→</span>
        </div>

        {/* Meta Row */}
        <div className="flex gap-5 mb-4">
          <div className="flex items-center gap-1.5">
            <span>👍</span>
            <span className="text-sm font-semibold text-[#2B2B2B]">{restaurant?.rating || '93'}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>⏱️</span>
            <span className="text-sm font-semibold text-[#2B2B2B]">{restaurant?.delivery || '15-25\''}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>🚲</span>
            <span className="text-sm font-semibold text-[#2B2B2B]">{restaurant?.fee || '7,00 MAD'}</span>
          </div>
        </div>

        {/* Prime Banner */}
        <div className="bg-purple-100 p-4 rounded-lg">
          <div className="bg-yellow-400 text-xs font-bold px-2 py-1 rounded inline-block mb-2">
            ⭐ PRIME
          </div>
          <p className="text-sm font-semibold text-[#2B2B2B]">Livraison gratuite sur chaque commande</p>
          <button className="text-sm font-semibold text-green-600 underline">
            Profitez d'un mois gratuit
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-300 px-5 flex gap-6 overflow-x-auto flex-shrink-0">
        {menuTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'text-[#2B2B2B] border-b-3 border-[#2B2B2B]'
                : 'text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Section Header */}
      <div className="px-5 py-4 flex justify-between items-center flex-shrink-0">
        <h2 className="text-xl font-bold text-[#2B2B2B]">{activeTab}</h2>
        <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300">
          →
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'Top des ventes' && (
          <div className="px-5 pb-10 flex gap-4 overflow-x-auto">
            {topItems.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 w-40 bg-gray-100 rounded-2xl overflow-hidden relative"
              >
                <div className="w-full h-28 bg-gray-300 relative">
                  <button className="absolute top-16 right-2 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                    +
                  </button>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-semibold text-[#2B2B2B] mb-1">{item.name}</h3>
                  <p className="text-sm font-bold text-[#2B2B2B]">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Offres Exclusives' && (
          <div className="px-5 pb-10 space-y-6">
            {exclusiveOffers.map((item) => (
              <div key={item.id} className="flex gap-4 items-start">
                <div className="w-28 h-24 bg-gray-300 rounded-lg flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-[#2B2B2B] mb-2">{item.name}</h3>
                  <p className="text-base font-bold text-[#2B2B2B] mb-2">{item.price}</p>
                  {item.popular && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-600">
                      <span>🛒</span>
                      <span>{item.popular}</span>
                    </div>
                  )}
                </div>
                <button className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 hover:bg-gray-300">
                  +
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Nouveautés' && (
          <div className="px-5 py-8 text-center text-gray-500">
            Aucun produit pour le moment
          </div>
        )}
      </div>
    </div>
  );
}

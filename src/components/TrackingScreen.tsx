import React from 'react';

interface TrackingScreenProps {
  onBack?: () => void;
}

export function TrackingScreen({ onBack }: TrackingScreenProps) {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-gray-300">
        <button onClick={onBack} className="text-[#2B2B2B] text-2xl">✕</button>
        <h1 className="text-xl font-semibold text-[#2B2B2B]">Suivi de commande</h1>
        <div className="w-6" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-10 overflow-y-auto">
        {/* Status Icon */}
        <div className="w-32 h-32 bg-[#FAF5EF] rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-6xl">🚲</span>
        </div>

        {/* Status Title */}
        <h2 className="text-3xl font-bold text-[#2B2B2B] text-center mb-2">En cours de livraison</h2>
        <p className="text-base text-gray-700 text-center mb-12">
          Votre commande arrive dans 25 minutes
        </p>

        {/* Timeline */}
        <div className="px-5">
          {/* Step 1 - Complete */}
          <div className="flex mb-0">
            <div className="flex flex-col items-center mr-4">
              <div className="w-4 h-4 rounded-full bg-green-500 mb-2" />
            </div>
            <div className="flex-1 pb-8">
              <h3 className="text-base font-semibold text-[#2B2B2B]">Commande confirmée</h3>
              <p className="text-sm text-gray-700">14:30</p>
            </div>
          </div>

          {/* Connector Line */}
          <div className="flex mb-0">
            <div className="flex flex-col items-center mr-4">
              <div className="w-0.5 h-10 bg-gray-300" />
            </div>
          </div>

          {/* Step 2 - Complete */}
          <div className="flex mb-0">
            <div className="flex flex-col items-center mr-4">
              <div className="w-4 h-4 rounded-full bg-green-500 mb-2" />
            </div>
            <div className="flex-1 pb-8">
              <h3 className="text-base font-semibold text-[#2B2B2B]">En préparation</h3>
              <p className="text-sm text-gray-700">14:35</p>
            </div>
          </div>

          {/* Connector Line */}
          <div className="flex mb-0">
            <div className="flex flex-col items-center mr-4">
              <div className="w-0.5 h-10 bg-gray-300" />
            </div>
          </div>

          {/* Step 3 - Current */}
          <div className="flex mb-0">
            <div className="flex flex-col items-center mr-4">
              <div className="w-4 h-4 rounded-full bg-[#F16529] mb-2" />
            </div>
            <div className="flex-1 pb-8">
              <h3 className="text-base font-semibold text-[#2B2B2B]">En livraison</h3>
              <p className="text-sm text-gray-700">15:00</p>
            </div>
          </div>

          {/* Connector Line - Faded */}
          <div className="flex mb-0">
            <div className="flex flex-col items-center mr-4">
              <div className="w-0.5 h-10 bg-gray-300 opacity-30" />
            </div>
          </div>

          {/* Step 4 - Pending */}
          <div className="flex">
            <div className="flex flex-col items-center mr-4">
              <div className="w-4 h-4 rounded-full bg-gray-300" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-[#2B2B2B] opacity-50">Livré</h3>
              <p className="text-sm text-gray-700 opacity-50">~15:25</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

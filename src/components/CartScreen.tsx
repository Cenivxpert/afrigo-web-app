import React, { useState } from 'react';

interface CartScreenProps {
  onBack?: () => void;
  onCheckout?: () => void;
}

export function CartScreen({ onBack, onCheckout }: CartScreenProps) {
  const [deliveryMode, setDeliveryMode] = useState('delivery');
  const [paymentMode, setPaymentMode] = useState('card');

  const cartItems = [
    { id: 1, name: 'Thieboudienne', quantity: 1, price: 95 },
    { id: 2, name: 'Yassa Poulet', quantity: 2, price: 75 },
    { id: 3, name: 'Alloco', quantity: 1, price: 35 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 15;
  const total = subtotal + deliveryFee;

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-4 border-b border-gray-300">
        <button onClick={onBack} className="text-[#2B2B2B] text-2xl">←</button>
        <h1 className="text-xl font-semibold text-[#2B2B2B] flex-1">Mon Panier</h1>
        <div className="w-6" />
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between items-center bg-white rounded-2xl p-4 mb-4 shadow-md">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-[#2B2B2B] mb-1">{item.name}</h3>
              <p className="text-base font-semibold text-[#F16529]">{item.price} DH</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                −
              </button>
              <span className="text-base font-semibold text-[#2B2B2B] w-5 text-center">{item.quantity}</span>
              <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-gray-200">
        {/* Mode de livraison */}
        <div className="mb-5">
          <h3 className="text-base font-semibold text-[#2B2B2B] mb-3">Mode</h3>
          <div className="flex gap-2.5">
            <button
              onClick={() => setDeliveryMode('delivery')}
              className={`flex-1 flex flex-col items-center gap-2 py-3 px-4 rounded-2xl font-semibold transition-colors ${
                deliveryMode === 'delivery'
                  ? 'bg-[#F16529] text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <span className="text-lg">🚲</span>
              Livraison
            </button>
            <button
              onClick={() => setDeliveryMode('pickup')}
              className={`flex-1 flex flex-col items-center gap-2 py-3 px-4 rounded-2xl font-semibold transition-colors ${
                deliveryMode === 'pickup'
                  ? 'bg-[#F16529] text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <span className="text-lg">🛍️</span>
              À emporter
            </button>
          </div>
        </div>

        {/* Moyen de paiement */}
        <div className="mb-5">
          <h3 className="text-base font-semibold text-[#2B2B2B] mb-3">Paiement</h3>
          <div className="flex gap-2.5">
            <button
              onClick={() => setPaymentMode('card')}
              className={`flex-1 flex flex-col items-center gap-2 py-3 px-2 rounded-lg text-sm font-semibold transition-colors ${
                paymentMode === 'card'
                  ? 'bg-[#F16529] text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <span>💳</span>
              Carte
            </button>
            <button
              onClick={() => setPaymentMode('cash')}
              className={`flex-1 flex flex-col items-center gap-2 py-3 px-2 rounded-lg text-sm font-semibold transition-colors ${
                paymentMode === 'cash'
                  ? 'bg-[#F16529] text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <span>💵</span>
              Cash
            </button>
            <button
              onClick={() => setPaymentMode('mobile')}
              className={`flex-1 flex flex-col items-center gap-2 py-3 px-2 rounded-lg text-sm font-semibold transition-colors ${
                paymentMode === 'mobile'
                  ? 'bg-[#F16529] text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <span>📱</span>
              Mobile
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2 mb-3">
          <div className="flex justify-between items-center">
            <span className="text-base text-gray-700">Sous-total</span>
            <span className="text-base font-semibold text-[#2B2B2B]">{subtotal} DH</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-base text-gray-700">Frais de livraison</span>
            <span className="text-base font-semibold text-[#2B2B2B]">{deliveryFee} DH</span>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center py-3 border-t border-gray-200 mb-4">
          <span className="text-xl font-semibold text-[#2B2B2B]">Total</span>
          <span className="text-2xl font-bold text-[#F16529]">{total} DH</span>
        </div>

        {/* Checkout Button */}
        <button
          onClick={onCheckout}
          className="w-full bg-[#F16529] py-3.5 rounded-2xl text-white text-lg font-semibold hover:bg-[#E54F1F] transition-colors"
        >
          Passer la commande
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreens } from './components/OnboardingScreens';
import { HomeScreen } from './components/HomeScreen';
import { RestaurantScreen } from './components/RestaurantScreen';
import { CartScreen } from './components/CartScreen';
import { TrackingScreen } from './components/TrackingScreen';
import { ProfileScreen } from './components/ProfileScreen';

type Screen = 'splash' | 'onboarding' | 'home' | 'restaurant' | 'cart' | 'tracking' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);

  // Simulate splash screen
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleRestaurantClick = (restaurant: any) => {
    setSelectedRestaurant(restaurant);
    setCurrentScreen('restaurant');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('home');
  };

  const handleViewCart = () => {
    setCurrentScreen('cart');
  };

  const handleCheckout = () => {
    setCurrentScreen('tracking');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handleProfileClick = () => {
    setCurrentScreen('profile');
  };

  // Mobile container with max width
  return (
    <div className="min-h-screen bg-[#2B2B2B] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl" style={{ height: '844px' }}>
        {currentScreen === 'splash' && <SplashScreen />}
        
        {currentScreen === 'onboarding' && (
          <OnboardingScreens onComplete={handleOnboardingComplete} />
        )}
        
        {currentScreen === 'home' && (
          <HomeScreen
            onRestaurantClick={handleRestaurantClick}
            onCartClick={handleViewCart}
            onProfileClick={handleProfileClick}
          />
        )}
        
        {currentScreen === 'restaurant' && selectedRestaurant && (
          <RestaurantScreen
            restaurant={selectedRestaurant}
            onBack={handleBackToHome}
            onViewCart={handleViewCart}
          />
        )}
        
        {currentScreen === 'cart' && (
          <CartScreen
            onBack={handleBackToHome}
            onCheckout={handleCheckout}
          />
        )}
        
        {currentScreen === 'tracking' && (
          <TrackingScreen onBack={handleBackToHome} />
        )}
        
        {currentScreen === 'profile' && (
          <ProfileScreen onBack={handleBackToHome} />
        )}
      </div>
    </div>
  );
}

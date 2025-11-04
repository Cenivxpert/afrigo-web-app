interface HomeScreenProps {
  onRestaurantClick?: (restaurant: any) => void;
  onCartClick?: () => void;
  onProfileClick?: () => void;
}

export function HomeScreen({ onRestaurantClick, onCartClick, onProfileClick }: HomeScreenProps) {
  const services = [
    {
      id: 1,
      title: 'Restaurants Africains',
      subtitle: 'Savourez l\'Afrique chez vous.',
      emoji: '🍽️',
      bgImage: '/unnamed (1).png',
      bgColor: 'from-[#FF5722] to-[#F16529]'
    },
    {
      id: 2,
      title: 'Courses & Épicerie',
      subtitle: 'Vos courses livrées en 30 min.',
      emoji: '🛒',
      bgImage: '/unnamed (2).png',
      bgColor: 'from-[#F16529] to-[#FF5722]'
    },
    {
      id: 3,
      title: 'Pharmacie',
      subtitle: 'Santé & Bien-être à portée.',
      emoji: '💊',
      bgImage: '/unnamed (3).png',
      bgColor: 'from-[#FF5722] to-[#F16529]'
    },
    {
      id: 4,
      title: 'Livraison Express',
      subtitle: 'Rapide, Fiable, AfriGo !',
      emoji: '⚡',
      bgImage: '/unnamed (4).png',
      bgColor: 'from-[#F16529] to-[#FF5722]'
    },
  ];

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header Orange */}
      <div className="bg-[#FF5722] py-3 px-4">
        <div className="flex items-center justify-center gap-2">
          <span className="text-white">📍</span>
          <span className="text-white font-medium">Marrakech, Maroc</span>
          <span className="text-white">▼</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Search Section */}
        <div className="p-5">
          <h2 className="text-xl font-bold text-[#2B2B2B] mb-2">Que souhaitez-vous commander ?</h2>
          <div className="h-1 bg-[#FF5722] w-full"></div>
        </div>

        {/* Service Cards */}
        <div className="px-4 pb-5 space-y-4">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => {
                if (service.id === 1) {
                  onRestaurantClick?.({ name: 'Restaurants Africains' });
                } else if (service.id === 2) {
                  onRestaurantClick?.({ name: 'Épicerie AfriGo', cuisine: 'Courses & produits' });
                } else if (service.id === 3) {
                  onRestaurantClick?.({ name: 'Pharmacie Centrale', cuisine: 'Médicaments & soins' });
                }
              }}
              className="w-full h-44 rounded-3xl overflow-hidden shadow-lg relative hover:shadow-xl transition-shadow"
              style={{
                backgroundImage: `linear-gradient(rgba(241, 101, 41, 0.3), rgba(255, 87, 34, 0.3)), url(${service.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Left Icon Circle */}
              <div className="absolute bottom-5 left-5 z-10">
                <div className="w-16 h-16 rounded-full bg-white/30 border-2 border-white/60 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-3xl">{service.emoji}</span>
                </div>
              </div>

              {/* Right Subtitle */}
              <div className="absolute right-5 top-1/2 transform -translate-y-1/2 z-5 max-w-[50%]">
                <p className="text-xl font-black text-white italic text-right leading-6 drop-shadow-lg">
                  {service.subtitle}
                </p>
              </div>

              {/* Top Label */}
              <div className="absolute top-5 left-5 bg-black/60 px-4 py-2 rounded-3xl backdrop-blur-sm">
                <p className="text-sm font-semibold text-white">{service.title}</p>
              </div>

              {/* Right Arrow */}
              <div className="absolute right-5 bottom-5 w-11 h-11 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white text-xl">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-[#E0E0E0] bg-white py-2 px-2 pb-5 flex justify-around">
        <button className="flex flex-col items-center gap-1 flex-1">
          <span className="text-2xl">🏠</span>
          <span className="text-[#FF5722] text-xs font-bold">ACCUEIL</span>
        </button>
        <button className="flex flex-col items-center gap-1 flex-1">
          <span className="text-2xl">📋</span>
          <span className="text-[#999999] text-xs font-bold">RÉSERVATIONS</span>
        </button>
        <button
          onClick={onCartClick}
          className="flex flex-col items-center gap-1 flex-1"
        >
          <span className="text-2xl">💳</span>
          <span className="text-[#999999] text-xs font-bold">PORTEFEUILLE</span>
        </button>
        <button
          onClick={onProfileClick}
          className="flex flex-col items-center gap-1 flex-1"
        >
          <span className="text-2xl">👤</span>
          <span className="text-[#999999] text-xs font-bold">PROFILE</span>
        </button>
      </div>
    </div>
  );
}

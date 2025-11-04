import { Builder } from '@builder.io/react';
import React from 'react';
import ReactDOM from 'react-dom/client';

// Initialisation Builder.io
Builder.init('1854c9a93c204cfe8eabbb5897975db8');

// Composant Home Screen pour Builder.io
const HomeScreenWeb = ({ title, searchPlaceholder, services }) => (
  <div style={{ fontFamily: 'sans-serif' }}>
    {/* Header */}
    <div style={{ 
      backgroundColor: '#FF5722', 
      padding: '20px',
      color: 'white'
    }}>
      <div style={{ fontSize: '14px', marginBottom: '10px' }}>
        📍 Marrakech, Maroc
      </div>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
        AfriGo
      </div>
    </div>

    {/* Search Section */}
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h2 style={{ fontSize: '20px', marginBottom: '15px' }}>
        {title || 'Que souhaitez-vous commander ?'}
      </h2>
      <input 
        type="text" 
        placeholder={searchPlaceholder || 'Rechercher un restaurant, un plat...'}
        style={{
          width: '100%',
          padding: '15px',
          borderRadius: '10px',
          border: '1px solid #ddd',
          fontSize: '16px'
        }}
      />
    </div>

    {/* Services Grid */}
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px',
      padding: '20px'
    }}>
      {(services || [
        { title: '🍽️ Restaurants Africains', image: 'https://via.placeholder.com/300x150/FF5722/fff?text=Restaurants' },
        { title: '🛒 Courses & Épicerie', image: 'https://via.placeholder.com/300x150/F16529/fff?text=Courses' },
        { title: '💊 Pharmacie', image: 'https://via.placeholder.com/300x150/FF5722/fff?text=Pharmacie' },
        { title: '🚀 Livraison Express', image: 'https://via.placeholder.com/300x150/F16529/fff?text=Express' }
      ]).map((service, index) => (
        <div 
          key={index}
          style={{
            borderRadius: '15px',
            overflow: 'hidden',
            position: 'relative',
            height: '150px',
            backgroundImage: `url(${service.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            right: '0',
            padding: '15px',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
            color: 'white',
            fontWeight: 'bold'
          }}>
            {service.title}
          </div>
        </div>
      ))}
    </div>

    {/* Bottom Navigation */}
    <div style={{
      position: 'fixed',
      bottom: '0',
      left: '0',
      right: '0',
      backgroundColor: 'white',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '15px',
      boxShadow: '0 -2px 8px rgba(0,0,0,0.1)'
    }}>
      {['🏠 Accueil', '📋 Réservations', '💳 Portefeuille', '👤 Profile'].map((item, i) => (
        <div key={i} style={{ textAlign: 'center', fontSize: '12px', cursor: 'pointer' }}>
          {item}
        </div>
      ))}
    </div>
  </div>
);

// Enregistrement du composant dans Builder.io
Builder.registerComponent(HomeScreenWeb, {
  name: 'HomeScreen',
  inputs: [
    {
      name: 'title',
      type: 'string',
      defaultValue: 'Que souhaitez-vous commander ?',
    },
    {
      name: 'searchPlaceholder',
      type: 'string',
      defaultValue: 'Rechercher un restaurant, un plat...',
    },
    {
      name: 'services',
      type: 'list',
      subFields: [
        {
          name: 'title',
          type: 'string',
        },
        {
          name: 'image',
          type: 'file',
          allowedFileTypes: ['jpeg', 'png', 'jpg', 'webp'],
        }
      ]
    }
  ],
});

// Composant Restaurant Card
const RestaurantCard = ({ name, image, rating, deliveryTime, fee, badge }) => (
  <div style={{
    borderRadius: '15px',
    overflow: 'hidden',
    marginBottom: '15px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    cursor: 'pointer'
  }}>
    <div style={{
      height: '150px',
      backgroundImage: `url(${image || 'https://via.placeholder.com/400x150/FF5722/fff?text=Restaurant'})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative'
    }}>
      {badge && (
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          backgroundColor: '#10B981',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '5px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {badge}
        </div>
      )}
    </div>
    <div style={{ padding: '15px' }}>
      <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{name}</h3>
      <div style={{ display: 'flex', gap: '15px', fontSize: '14px', color: '#666' }}>
        <span>👍 {rating}%</span>
        <span>⏱️ {deliveryTime}</span>
        <span>🚲 {fee} MAD</span>
      </div>
    </div>
  </div>
);

Builder.registerComponent(RestaurantCard, {
  name: 'RestaurantCard',
  inputs: [
    { name: 'name', type: 'string', defaultValue: 'Restaurant Name' },
    { name: 'image', type: 'file', allowedFileTypes: ['jpeg', 'png', 'jpg', 'webp'] },
    { name: 'rating', type: 'number', defaultValue: 90 },
    { name: 'deliveryTime', type: 'string', defaultValue: '20-30 min' },
    { name: 'fee', type: 'number', defaultValue: 10 },
    { name: 'badge', type: 'string' },
  ],
});

// Composant Dish Card
const DishCard = ({ name, image, price, description, calories }) => (
  <div style={{
    borderRadius: '15px',
    overflow: 'hidden',
    marginBottom: '15px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    cursor: 'pointer'
  }}>
    <div style={{
      height: '200px',
      backgroundImage: `url(${image || 'https://via.placeholder.com/400x200/FF5722/fff?text=Dish'})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }} />
    <div style={{ padding: '15px' }}>
      <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{name}</h3>
      <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#666' }}>{description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#FF5722' }}>
          {price} MAD
        </span>
        {calories && (
          <span style={{ fontSize: '12px', color: '#999' }}>
            🔥 {calories} kcal
          </span>
        )}
      </div>
    </div>
  </div>
);

Builder.registerComponent(DishCard, {
  name: 'DishCard',
  inputs: [
    { name: 'name', type: 'string', defaultValue: 'Dish Name' },
    { name: 'description', type: 'longText', defaultValue: 'Description du plat...' },
    { name: 'image', type: 'file', allowedFileTypes: ['jpeg', 'png', 'jpg', 'webp'] },
    { name: 'price', type: 'number', defaultValue: 79 },
    { name: 'calories', type: 'number', defaultValue: 550 },
  ],
});

console.log('Builder.io components registered successfully!');
console.log('Go to https://builder.io to edit your components visually');

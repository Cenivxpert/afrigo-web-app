import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export function RestaurantsListScreen({ navigation }: any) {
  const categories = [
    { id: 1, name: 'Promotions', icon: '🏷️' },
    { id: 2, name: 'Burgers', icon: '🍔' },
    { id: 3, name: 'Sandwichs', icon: '🥪' },
    { id: 4, name: 'Poulet', icon: '🍗' },
  ];

  const restaurants = [
    { 
      id: 1, 
      name: 'BlackChich', 
      logo: '🍽️',
      rating: 88, 
      reviews: 200,
      delivery: '20-30 min', 
      fee: '10,00 MAD',
      image: require('../../assets/unnamed.png'),
      badge: '-30% sélection',
      sponsored: true
    },
    { 
      id: 2, 
      name: 'Mama Afrika', 
      logo: '🍴',
      rating: 93, 
      reviews: 500,
      delivery: '15-25 min', 
      fee: '7,00 MAD',
      image: require('../../assets/unnamed (1).png')
    },
    { 
      id: 3, 
      name: 'Le Labo Africain', 
      logo: '🥘',
      rating: 85, 
      reviews: 238,
      delivery: '35-45 min', 
      fee: '7,00 MAD',
      image: require('../../assets/unnamed (2).png')
    },
  ];

  const popularBrands = [
    { name: 'Panini Grill', fee: '10,00 MAD', logo: '🥖' },
    { name: "McDonald's", fee: '7,00 MAD', logo: '🍔' },
    { name: 'Tacos de Lyon', fee: '5,00 MAD', logo: '🌮' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#2B2B2B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.locationButton}>
          <Ionicons name="bed-outline" size={20} color="#2B2B2B" />
          <Text style={styles.locationText}>Rue de Tiznit</Text>
          <Ionicons name="chevron-down" size={20} color="#2B2B2B" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.title}>Restaurants</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999999" />
          <TextInput 
            style={styles.searchInput}
            placeholder="Recherche dans Glovo"
            placeholderTextColor="#999999"
          />
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryChip}>
              <Text style={styles.categoryEmoji}>{category.icon}</Text>
              <Text style={styles.categoryText}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Type de plat</Text>
            <Ionicons name="chevron-down" size={16} color="#2B2B2B" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="walk" size={16} color="#2B2B2B" />
            <Text style={styles.filterText}>À emporter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Trier par</Text>
            <Ionicons name="chevron-down" size={16} color="#2B2B2B" />
          </TouchableOpacity>
        </View>

        {/* Popular Brands */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Marques populaires</Text>
            <Ionicons name="information-circle-outline" size={20} color="#999999" />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.brandsScroll}>
            {popularBrands.map((brand, index) => (
              <TouchableOpacity key={index} style={styles.brandCard}>
                <View style={styles.brandLogo}>
                  <Text style={styles.brandEmoji}>{brand.logo}</Text>
                </View>
                <View style={styles.brandFee}>
                  <Ionicons name="bicycle" size={14} color="#2B2B2B" />
                  <Text style={styles.brandFeeText}>{brand.fee}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Preferred Dishes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vos plats préférés</Text>
          {restaurants.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.restaurantCard}
              onPress={() => navigation.navigate('Restaurant', { restaurant })}
            >
              <View style={styles.restaurantImageContainer}>
                <Image source={restaurant.image} style={styles.restaurantImage} resizeMode="cover" />
                {restaurant.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{restaurant.badge}</Text>
                  </View>
                )}
              </View>
              <View style={styles.restaurantInfo}>
                <View style={styles.restaurantHeader}>
                  <View style={styles.restaurantTitleRow}>
                    <Text style={styles.restaurantEmoji}>{restaurant.logo}</Text>
                    <Text style={styles.restaurantName}>{restaurant.name}</Text>
                  </View>
                  <TouchableOpacity>
                    <Ionicons name="heart-outline" size={24} color="#2B2B2B" />
                  </TouchableOpacity>
                </View>
                <View style={styles.restaurantMeta}>
                  <Ionicons name="thumbs-up" size={14} color="#2B2B2B" />
                  <Text style={styles.rating}>{restaurant.rating}%</Text>
                  <Text style={styles.reviews}>({restaurant.reviews})</Text>
                  <Text style={styles.dot}>•</Text>
                  <Text style={styles.delivery}>{restaurant.delivery}</Text>
                  <Text style={styles.dot}>•</Text>
                  <View style={styles.feeContainer}>
                    <Ionicons name="bicycle" size={14} color="#2B2B2B" />
                    <Text style={styles.fee}>{restaurant.fee}</Text>
                  </View>
                </View>
                {restaurant.sponsored && (
                  <Text style={styles.sponsored}>Sponsorisé</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Prime Banner */}
        <View style={styles.primeBanner}>
          <View style={styles.primeContent}>
            <Text style={styles.primeTitle}>Économisez environ 11,00 MAD sur chaque commande</Text>
            <Text style={styles.primeSubtitle}>Essayez le premier mois gratuitement</Text>
          </View>
          <View style={styles.primeBadge}>
            <Text style={styles.primeBadgeText}>⭐ PRIME</Text>
          </View>
          <TouchableOpacity style={styles.primeArrow}>
            <Ionicons name="chevron-forward" size={24} color="#2B2B2B" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Ionicons name="home" size={26} color="#FF5722" />
          <Text style={[styles.navText, { color: '#FF5722' }]}>Accueil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="search" size={26} color="#999999" />
          <Text style={styles.navText}>Explorer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Cart')}>
          <Ionicons name="bag-outline" size={26} color="#999999" />
          <Text style={styles.navText}>Commandes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-outline" size={26} color="#999999" />
          <Text style={styles.navText}>Compte</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  locationButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  scrollView: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2B2B2B',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#2B2B2B',
  },
  categoriesScroll: {
    marginBottom: 16,
    paddingLeft: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    gap: 8,
  },
  categoryEmoji: {
    fontSize: 20,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2B2B2B',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2B2B2B',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  brandsScroll: {
    paddingLeft: 20,
  },
  brandCard: {
    width: 100,
    marginRight: 16,
    alignItems: 'center',
  },
  brandLogo: {
    width: 100,
    height: 100,
    backgroundColor: '#2B2B2B',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  brandEmoji: {
    fontSize: 40,
  },
  brandFee: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  brandFeeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  restaurantCard: {
    marginBottom: 20,
    marginHorizontal: 20,
  },
  restaurantImageContainer: {
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  restaurantImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#F5F5F5',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  restaurantInfo: {
    gap: 8,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restaurantTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  restaurantEmoji: {
    fontSize: 20,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  reviews: {
    fontSize: 14,
    color: '#999999',
  },
  dot: {
    fontSize: 14,
    color: '#999999',
  },
  delivery: {
    fontSize: 14,
    color: '#2B2B2B',
  },
  feeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  fee: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  sponsored: {
    fontSize: 13,
    color: '#999999',
  },
  primeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8E3F8',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    gap: 12,
  },
  primeContent: {
    flex: 1,
  },
  primeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  primeSubtitle: {
    fontSize: 13,
    color: '#666666',
  },
  primeBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  primeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  primeArrow: {
    padding: 4,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingVertical: 8,
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  navText: {
    fontSize: 10,
    color: '#999999',
    fontWeight: '600',
  },
});

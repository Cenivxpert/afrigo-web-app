import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export function DishDetailScreen({ navigation, route }: any) {
  const { dish } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const options = [
    { id: 1, name: 'Sans oignons', price: 0 },
    { id: 2, name: 'Sans tomate', price: 0 },
    { id: 3, name: 'Extra fromage', price: 5 },
    { id: 4, name: 'Extra viande', price: 10 },
  ];

  const sides = [
    { id: 1, name: 'Frites', price: 15, image: '🍟' },
    { id: 2, name: 'Salade', price: 12, image: '🥗' },
    { id: 3, name: 'Onion Rings', price: 18, image: '🧅' },
  ];

  const drinks = [
    { id: 1, name: 'Coca-Cola', price: 8, image: '🥤' },
    { id: 2, name: 'Sprite', price: 8, image: '🥤' },
    { id: 3, name: 'Eau', price: 5, image: '💧' },
  ];

  const toggleOption = (optionName: string) => {
    if (selectedOptions.includes(optionName)) {
      setSelectedOptions(selectedOptions.filter(o => o !== optionName));
    } else {
      setSelectedOptions([...selectedOptions, optionName]);
    }
  };

  const calculateTotal = () => {
    const basePrice = parseFloat(dish?.price?.replace(/[^\d,]/g, '').replace(',', '.')) || 79;
    const optionsPrice = options
      .filter(opt => selectedOptions.includes(opt.name))
      .reduce((sum, opt) => sum + opt.price, 0);
    return ((basePrice + optionsPrice) * quantity).toFixed(2);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#2B2B2B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="heart-outline" size={24} color="#2B2B2B" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Dish Image */}
        <View style={styles.imageContainer}>
          <Image 
            source={dish?.image || require('../../assets/unnamed.png')} 
            style={styles.dishImage}
            resizeMode="cover"
          />
        </View>

        {/* Dish Info */}
        <View style={styles.dishInfo}>
          <Text style={styles.dishName}>{dish?.name || 'Best Of™ Big Tasty™'}</Text>
          <Text style={styles.dishDescription}>
            Un burger savoureux avec du bœuf, bacon, fromage, salade, tomates, et sauce spéciale sur un pain grillé.
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.dishPrice}>{dish?.price || '79,00 MAD'}</Text>
            <View style={styles.caloriesBadge}>
              <Text style={styles.caloriesText}>🔥 550 kcal</Text>
            </View>
          </View>
        </View>

        {/* Popular Badge */}
        <View style={styles.popularSection}>
          <View style={styles.popularBadge}>
            <Ionicons name="bag-handle" size={16} color="#2B2B2B" />
            <Text style={styles.popularText}>10k+ l'ont commandé</Text>
          </View>
        </View>

        {/* Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personnalisez votre plat</Text>
          {options.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionItem}
              onPress={() => toggleOption(option.name)}
            >
              <View style={styles.optionLeft}>
                <View style={[styles.checkbox, selectedOptions.includes(option.name) && styles.checkboxActive]}>
                  {selectedOptions.includes(option.name) && (
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  )}
                </View>
                <Text style={styles.optionName}>{option.name}</Text>
              </View>
              {option.price > 0 && (
                <Text style={styles.optionPrice}>+{option.price} MAD</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Accompagnements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accompagnements</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sidesScroll}>
            {sides.map((side) => (
              <TouchableOpacity key={side.id} style={styles.sideCard}>
                <View style={styles.sideImageContainer}>
                  <Text style={styles.sideEmoji}>{side.image}</Text>
                </View>
                <Text style={styles.sideName}>{side.name}</Text>
                <Text style={styles.sidePrice}>{side.price} MAD</Text>
                <TouchableOpacity style={styles.addSideButton}>
                  <Ionicons name="add" size={18} color="#2B2B2B" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Boissons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Boissons</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sidesScroll}>
            {drinks.map((drink) => (
              <TouchableOpacity key={drink.id} style={styles.sideCard}>
                <View style={styles.sideImageContainer}>
                  <Text style={styles.sideEmoji}>{drink.image}</Text>
                </View>
                <Text style={styles.sideName}>{drink.name}</Text>
                <Text style={styles.sidePrice}>{drink.price} MAD</Text>
                <TouchableOpacity style={styles.addSideButton}>
                  <Ionicons name="add" size={18} color="#2B2B2B" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Instructions spéciales */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions spéciales</Text>
          <TouchableOpacity style={styles.instructionsButton}>
            <Ionicons name="document-text-outline" size={20} color="#666666" />
            <Text style={styles.instructionsText}>Ajouter des instructions (optionnel)</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity 
            style={styles.quantityButton}
            onPress={() => quantity > 1 && setQuantity(quantity - 1)}
          >
            <Ionicons name="remove" size={20} color="#2B2B2B" />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity 
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Ionicons name="add" size={20} color="#2B2B2B" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
          style={styles.addToCartButton}
          onPress={() => {
            // Ajouter au panier
            navigation.navigate('Cart');
          }}
        >
          <Ionicons name="cart" size={20} color="#FFFFFF" />
          <Text style={styles.addToCartText}>Ajouter • {calculateTotal()} MAD</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#F5F5F5',
  },
  dishImage: {
    width: '100%',
    height: '100%',
  },
  dishInfo: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  dishName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2B2B2B',
    marginBottom: 12,
  },
  dishDescription: {
    fontSize: 15,
    color: '#666666',
    lineHeight: 22,
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dishPrice: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  caloriesBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  caloriesText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF6B00',
  },
  popularSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  popularBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 6,
  },
  popularText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 16,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D0D0D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  optionName: {
    fontSize: 16,
    color: '#2B2B2B',
  },
  optionPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666666',
  },
  sidesScroll: {
    marginLeft: -20,
    paddingLeft: 20,
  },
  sideCard: {
    width: 120,
    marginRight: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  sideImageContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  sideEmoji: {
    fontSize: 30,
  },
  sideName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 4,
    textAlign: 'center',
  },
  sidePrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 8,
  },
  addSideButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  instructionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  instructionsText: {
    fontSize: 15,
    color: '#666666',
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 24,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingHorizontal: 8,
    gap: 12,
  },
  quantityButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2B2B2B',
    minWidth: 30,
    textAlign: 'center',
  },
  addToCartButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FF5722',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

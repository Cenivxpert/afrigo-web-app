# 🎨 Maquette Visuelle - AfriGo Delivery App

## 📱 Navigation de l'Application

```
Splash Screen
    ↓
Onboarding (3 écrans)
    ↓
Home Screen (4 cartes services)
    ├─→ Restaurants Africains → RestaurantsList
    ├─→ Courses & Épicerie
    ├─→ Pharmacie
    └─→ Livraison Express
         ↓
RestaurantsList (Style Glovo)
    ├─→ Catégories (Promotions, Burgers, Sandwichs, Poulet)
    ├─→ Filtres (Type de plat, À emporter, Trier par)
    └─→ Liste restaurants → RestaurantScreen
         ↓
RestaurantScreen
    ├─→ Hero image + Logo
    ├─→ Tabs (Top des ventes, Offres Exclusives, Nouveautés)
    └─→ Menu items → DishDetailScreen
         ↓
DishDetailScreen
    ├─→ Image du plat
    ├─→ Personnalisation (options, accompagnements, boissons)
    ├─→ Quantité
    └─→ Ajouter au panier → CartScreen
         ↓
CartScreen → TrackingScreen
```

## 🖼️ Captures d'Écran des Composants

### 1. **Home Screen**
- **Header** : Orange (#FF5722), location "Marrakech, Maroc"
- **Search** : "Que souhaitez-vous commander ?"
- **4 Cartes Services** avec images de fond :
  * 🍽️ Restaurants Africains
  * 🛒 Courses & Épicerie  
  * 💊 Pharmacie
  * 🚀 Livraison Express
- **Bottom Nav** : Accueil | Réservations | Portefeuille | Profile

### 2. **RestaurantsList Screen**
- **Header** : "Rue de Tiznit" avec bouton retour
- **Search** : "Recherche dans Glovo"
- **Categories** : Scroll horizontal (Promotions 🏷️, Burgers 🍔, Sandwichs 🥪, Poulet 🍗)
- **Filtres** : Type de plat | À emporter | Trier par
- **Marques Populaires** : Carousel avec logos
- **Restaurant Cards** :
  * BlackChich - 88% 👍 - 20-30 min - 10 MAD - Badge "-30% sélection"
  * Mama Afrika - 93% 👍 - 15-25 min - 7 MAD
  * Le Labo Africain - 85% 👍 - 35-45 min - 7 MAD
- **Prime Banner** en bas

### 3. **RestaurantScreen**
- **Hero Image** : 200px avec overlay header (back, search, ❤️, menu)
- **Logo** : Positionné en bas-gauche du hero
- **Info** :
  * Nom du restaurant
  * Badge "Les mieux notés"
  * Meta : % 👍, temps de livraison, frais avec 🚲
  * Prime banner (violet)
- **Tabs** : Top des ventes | Offres Exclusives | Nouveautés
- **Top des ventes** (scroll horizontal) :
  * Best Of™ Big Tasty™ - 79 MAD
  * Best Of™ Big Mac™ - 64 MAD
  * Menu Duo Mac™ - 95 MAD
- **Offres Exclusives** (liste verticale) :
  * Menu Duo Big Mac™ - 95 MAD - "10k+ l'ont commandé"
  * Menu Duo Mixte - 95 MAD
  * Menu Duo Filet-o-Fish™ - 82 MAD
  * Menu Big Mac™ + Chicken - 80 MAD

### 4. **DishDetailScreen**
- **Header** : Bouton retour + ❤️
- **Hero Image** : 300px - Photo du plat
- **Info** :
  * Nom du plat
  * Description
  * Prix de base
  * Badge 🔥 550 kcal
  * Badge 🛍️ "10k+ l'ont commandé"
- **Personnalisation** (checkboxes) :
  * ☐ Sans oignons (0 MAD)
  * ☐ Sans tomate (0 MAD)
  * ☐ Extra fromage (+5 MAD)
  * ☐ Extra viande (+10 MAD)
- **Accompagnements** (scroll horizontal) :
  * 🍟 Frites - 15 MAD
  * 🥗 Salade - 12 MAD
  * 🧅 Onion Rings - 18 MAD
- **Boissons** (scroll horizontal) :
  * 🥤 Coca-Cola - 8 MAD
  * 🥤 Sprite - 8 MAD
  * 💧 Eau - 5 MAD
- **Instructions spéciales** : Bouton
- **Bottom Bar** :
  * Sélecteur de quantité : [-] [1] [+]
  * Bouton "Ajouter • [Prix total] MAD" (orange)

## 🎨 Palette de Couleurs

- **Primary** : #FF5722 (Orange AfriGo)
- **Secondary** : #F16529
- **Background** : #FFFFFF
- **Text** : #2B2B2B
- **Badges** : #10B981 (vert), #8B5CF6 (violet Prime)

## 📐 Spécifications Techniques

- **Framework** : React Native + Expo SDK 54
- **Navigation** : @react-navigation/stack
- **Icons** : @expo/vector-icons
- **Images** : Local assets (logo.png, unnamed.png series)
- **Fonts** : System default
- **Safe Area** : react-native-safe-area-context

## 🚀 Visualiser la Maquette

### Méthode 1 : Expo Go (Recommandé)
```powershell
npx expo start --tunnel
```
Scannez le QR code avec l'app Expo Go sur votre smartphone.

### Méthode 2 : Web Preview
```powershell
npx expo start --web
```
Ouvre dans le navigateur (fonctionnalités limitées).

### Méthode 3 : Émulateur Android
```powershell
npx expo start --android
```

### Méthode 4 : Simulateur iOS (Mac uniquement)
```powershell
npx expo start --ios
```

## 📊 Flow Utilisateur

1. **Lancement** → Splash Screen (2s)
2. **Onboarding** → 3 écrans explicatifs (swipeable)
3. **Home** → Sélection service "Restaurants Africains"
4. **Liste Restaurants** → Filtrage/recherche → Clic sur restaurant
5. **Menu Restaurant** → Navigation tabs → Clic sur plat
6. **Détail Plat** → Personnalisation → Ajout quantité → "Ajouter"
7. **Panier** → Validation commande
8. **Tracking** → Suivi en temps réel

## 🔗 Liens Utiles

- **Tunnel Expo** : exp://ihaw78q-anonymous-8082.exp.direct
- **Assets** : `/assets` (logo.png, images de plats)
- **Composants** : `/src/components`
- **UI Library** : `/src/components/ui` (shadcn-inspired)

---

**Note** : Cette maquette est une application React Native entièrement fonctionnelle, pas un simple prototype statique.

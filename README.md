# 🎨 Guide Builder.io pour AfriGo

## 🚨 Important
Builder.io ne supporte PAS React Native directement. Ce dossier contient une **version React Web** de votre app pour utiliser l'éditeur visuel Builder.io.

## 📋 Étapes d'Installation

### 1. Installation des dépendances
```powershell
cd web-version
npm install
```

### 2. Démarrer le serveur de développement
```powershell
npm run dev
```

Le navigateur s'ouvrira automatiquement sur http://localhost:3000

## 🎯 Utiliser Builder.io Visual Editor

### Option A : Via le site Builder.io (Recommandé)

1. **Allez sur https://builder.io/login**
2. **Connectez-vous avec votre compte**
3. **Allez dans votre espace** : https://builder.io/models
4. **Créez un nouveau modèle "page"**
5. **Cliquez sur "Edit"** pour ouvrir l'éditeur visuel
6. **Dans l'éditeur, vous pourrez :**
   - 🎨 Modifier les couleurs via la palette
   - 📐 Ajuster les tailles et espacements
   - 🖼️ Uploader des images
   - ✍️ Changer les textes
   - 🎭 Appliquer des styles
   - 📱 Prévisualiser sur mobile/desktop

### Option B : Via l'extension VS Code

1. **Ouvrez un fichier dans `web-version/`**
2. **Appuyez sur `Ctrl+Shift+P`**
3. **Tapez** : `Builder: Open Visual Editor`
4. L'éditeur s'ouvrira dans VS Code

## 🔧 Composants Disponibles

Vos composants React Native ont été convertis en composants React Web :

| Composant | Propriétés Éditables |
|-----------|---------------------|
| **HomeScreen** | title, searchPlaceholder, services[] |
| **RestaurantCard** | name, image, rating, deliveryTime, fee, badge |
| **DishCard** | name, description, image, price, calories |

## 🎨 Workflow Builder.io

### 1. Créer une Page
- Allez sur https://builder.io
- Cliquez sur "New" → "Page"
- Nommez votre page (ex: "home", "restaurants", "menu")

### 2. Éditer Visuellement
- **Drag & Drop** : Glissez vos composants (HomeScreen, RestaurantCard, etc.)
- **Styles** : Cliquez sur n'importe quel élément pour modifier :
  - 🎨 Couleurs (background, text, border)
  - 📏 Dimensions (width, height, padding, margin)
  - 🔤 Typographie (font, size, weight)
  - 🌈 Effets (shadow, opacity, transform)
- **Responsive** : Basculez entre Desktop/Tablet/Mobile
- **Preview** : Testez en temps réel

### 3. Publier
- Cliquez sur "Publish"
- Votre design est sauvegardé

### 4. Récupérer le Code
Builder.io génère automatiquement le code React !

## 🔄 Convertir de Web vers React Native

Une fois votre design terminé dans Builder.io :

### 1. Extraire les styles
Dans Builder.io, les styles CSS seront affichés. Exemple :
```css
background-color: #FF5722;
padding: 20px;
border-radius: 15px;
```

### 2. Convertir en React Native StyleSheet
```javascript
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FF5722',
    padding: 20,
    borderRadius: 15,
  }
});
```

### 3. Règles de conversion

| CSS | React Native |
|-----|--------------|
| `background-color` | `backgroundColor` |
| `font-size` | `fontSize` |
| `padding: 20px` | `padding: 20` |
| `display: flex` | `flexDirection: 'row'` |
| `justify-content` | `justifyContent` |
| `align-items` | `alignItems` |

## 🛠️ Alternatives pour React Native Direct

Si vous voulez vraiment éditer visuellement du React Native :

### 1. **Draftbit** (Recommandé)
- URL : https://draftbit.com
- Éditeur visuel drag-and-drop pour React Native
- Export vers Expo
- ✅ Compatible avec votre projet

### 2. **FlutterFlow** (Alternative)
- URL : https://flutterflow.io
- Éditeur visuel pour Flutter
- Peut exporter en code

### 3. **Noodl**
- URL : https://noodl.net
- Visual programming pour React

### 4. **Adalo** ou **Bubble**
- No-code builders
- Limitées en customisation

## 📱 Utiliser Draftbit (Meilleure Alternative)

### Installation
1. Allez sur https://draftbit.com
2. Créez un compte gratuit
3. Choisissez "Start from Scratch"
4. Activez "Expo" comme framework

### Import de votre code
1. Dans Draftbit, créez vos écrans
2. Utilisez l'éditeur visuel drag-and-drop
3. Ajustez les couleurs via la palette de couleurs
4. Modifiez les styles visuellement
5. Exportez vers Expo !

### Avantages Draftbit
- ✅ Édition visuelle complète
- ✅ Palette de couleurs intégrée
- ✅ Bibliothèque de composants
- ✅ Export vers Expo/React Native
- ✅ Code propre généré
- ✅ Preview en temps réel

## 🎯 Recommandation Finale

Pour **éditer visuellement votre app React Native** :

### Pour le Design Initial
**Utilisez Draftbit** : https://draftbit.com
- Créez vos écrans visuellement
- Ajustez couleurs, formes, styles
- Exportez le code Expo

### Pour le Design Web
**Utilisez Builder.io** avec ce dossier `web-version`
- Parfait pour une version web de votre app
- Éditeur visuel puissant
- Convertissez ensuite en React Native

## 📞 Support

Si vous avez des questions :
1. Documentation Builder.io : https://www.builder.io/c/docs
2. Documentation Draftbit : https://docs.draftbit.com
3. Community Expo : https://forums.expo.dev

---

**Note** : La vraie solution pour un éditeur visuel React Native est **Draftbit**, pas Builder.io.

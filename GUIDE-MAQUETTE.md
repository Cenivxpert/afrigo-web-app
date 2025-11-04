# 📸 Guide de Capture de Maquette

## Méthode 1 : Screenshots depuis Expo Go
1. Ouvrez l'app via le QR code
2. Sur votre téléphone : Prenez des screenshots de chaque écran
3. Transférez les images sur votre PC

## Méthode 2 : Screenshots depuis Simulateur iOS (Mac)
```bash
xcrun simctl io booted screenshot screenshot.png
```

## Méthode 3 : Screenshots depuis Émulateur Android
```powershell
adb shell screencap -p /sdcard/screenshot.png
adb pull /sdcard/screenshot.png
```

## Méthode 4 : Enregistrement Vidéo de Démo
### Android :
```powershell
adb shell screenrecord /sdcard/demo.mp4
# Utilisez l'app pendant la démo
# Ctrl+C pour arrêter
adb pull /sdcard/demo.mp4
```

### iOS (Mac uniquement) :
```bash
xcrun simctl io booted recordVideo demo.mov
```

## 📊 Créer un Portfolio de Maquette

### Structure Recommandée :
```
AfriGo-Maquette/
├── 01-Splash.png
├── 02-Onboarding-1.png
├── 03-Onboarding-2.png
├── 04-Onboarding-3.png
├── 05-Home.png
├── 06-RestaurantsList.png
├── 07-RestaurantDetail.png
├── 08-DishDetail.png
├── 09-Cart.png
├── 10-Tracking.png
├── demo-video.mp4
└── README.md (description du flow)
```

## 🌐 Héberger la Maquette en Ligne

### Option A : GitHub Pages
1. Créez un repo GitHub
2. Uploadez les screenshots
3. Créez une page HTML showcase

### Option B : Notion/Figma
1. Importez les screenshots dans Notion
2. Créez un document de présentation
3. Ou importez dans Figma pour annotations

### Option C : Loom/YouTube
1. Enregistrez une vidéo de démonstration
2. Uploadez sur YouTube ou Loom
3. Partagez le lien

## 🚀 Partage Rapide

### Expo Snack (Code + Preview)
1. Allez sur https://snack.expo.dev/
2. Copiez vos fichiers
3. Partagez le lien Snack

### TestFlight (iOS - Beta Distribution)
1. Inscrivez-vous au Apple Developer Program (99$/an)
2. `eas build --platform ios`
3. Uploadez sur App Store Connect
4. Invitez des testeurs via TestFlight

### APK Direct (Android)
1. `eas build --platform android --profile preview`
2. Téléchargez l'APK
3. Partagez le fichier .apk directement

## 📱 QR Code Actuel
```
exp://ihaw78q-anonymous-8081.exp.direct
```

**Note** : Ce tunnel Expo est temporaire et expire quand vous fermez le serveur.
Pour un lien permanent, utilisez EAS Build ou déployez sur web.

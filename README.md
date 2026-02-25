# Les Deux Soeurs - Site Vitrine Premium

Site web vitrine premium pour "Les Deux Soeurs", boutique de décoration spécialisée en ballons d'anniversaire à Paris.

## 🎈 À Propos

Un site Next.js 15 sophistiqué avec des animations GSAP, Motion, et des effets WebGL pour une expérience utilisateur magique et féerique.

## ✨ Fonctionnalités

- **Design Féerique** : Univers rose, féminin et floral avec animations premium
- **Animations Avancées** : GSAP, Framer Motion, particules WebGL
- **Performance Optimale** : Next.js 15, React 19, optimisations images
- **SEO Optimisé** : Metadata, sitemap, structured data
- **Responsive** : Design mobile-first parfaitement adapté
- **Accessibilité** : WCAG AAA, support reduced motion

## 🚀 Technologies

- **Framework** : Next.js 15.1+ (App Router)
- **UI** : React 19, TypeScript
- **Styling** : Tailwind CSS 4
- **Animations** : GSAP 3.14+, Framer Motion 12+
- **WebGL** : OGL pour effets de particules
- **Icons** : Lucide React
- **Validation** : Zod
- **Email** : Resend

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
npm run build

# Démarrer en production
npm start
```

## 🎨 Design System

### Palette de Couleurs

- **Rose pâle** : `#FFF5F8` (background)
- **Rose pastel** : `#FFE8F0` (surface)
- **Rose vif** : `#FF69B4` (accent)
- **Rose profond** : `#FF1493` (accent-2)
- **Or** : `#F4C430` (gold)
- **Lavande** : `#E6D5FF` (accents floraux)

### Typographie

- **Display** : Comfortaa (titres féeriques)
- **Script** : Pacifico (accents)
- **Body** : Nunito (lisibilité)

## 📁 Structure du Projet

```
les-deux-soeurs/
├── app/                      # Pages Next.js (App Router)
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx            # Page d'accueil
│   ├── collections/        # Page collections
│   ├── a-propos/          # Page à propos
│   ├── sitemap.ts         # Sitemap
│   └── manifest.ts        # PWA manifest
├── components/
│   ├── animations/        # Composants d'animation
│   │   ├── FloatingPetals.tsx
│   │   ├── SplitText.tsx
│   │   ├── BlurText.tsx
│   │   ├── ShimmerText.tsx
│   │   ├── FloatingBalloon.tsx
│   │   ├── FlowerBurst.tsx
│   │   ├── CountUpSparkle.tsx
│   │   ├── WaveText.tsx
│   │   └── RotatingText.tsx
│   ├── ui/               # Composants UI
│   │   ├── SparklesCard.tsx
│   │   ├── MagicButton.tsx
│   │   └── ScrollIndicator.tsx
│   └── sections/         # Sections de page
│       ├── HeroSection.tsx
│       ├── TrustBadges.tsx
│       ├── CollectionsSection.tsx
│       ├── WhyUsSection.tsx
│       ├── ProcessRoadmap.tsx
│       ├── SocialProof.tsx
│       ├── FAQSection.tsx
│       ├── ContactSection.tsx
│       └── Footer.tsx
├── hooks/                # Custom React hooks
├── lib/                  # Utilitaires
└── public/              # Assets statiques
```

## 🎯 Composants Principaux

### Animations

- **FloatingPetals** : Particules de pétales WebGL en arrière-plan
- **SplitText** : Animation lettre par lettre avec GSAP
- **BlurText** : Texte qui apparaît depuis le flou
- **ShimmerText** : Effet de brillance traversant le texte
- **FloatingBalloon** : Ballon 3D animé avec parallaxe
- **FlowerBurst** : Animation de fleurs qui éclosent
- **CountUpSparkle** : Compteur avec particules scintillantes
- **WaveText** : Texte avec effet de vague
- **RotatingText** : Rotation de textes

### UI

- **SparklesCard** : Cards avec particules au survol
- **MagicButton** : Boutons avec effets magiques
- **ScrollIndicator** : Indicateur de scroll animé

## 🌐 Pages

- **/** : Page d'accueil avec hero, collections, témoignages, FAQ
- **/collections** : Toutes les collections de ballons
- **/a-propos** : Histoire et valeurs de Les Deux Soeurs

## ⚡ Performance

- Images optimisées (WebP/AVIF)
- Code splitting automatique
- Lazy loading
- Font optimization
- Core Web Vitals optimisés

## 🎨 Personnalisation

Modifiez le design system dans `tailwind.config.ts` et `app/globals.css`.

## 📱 Responsive

- **Mobile** : < 640px
- **Tablet** : 640px - 1024px
- **Desktop** : > 1024px

## ♿ Accessibilité

- Semantic HTML
- ARIA labels
- Focus states
- Contraste WCAG AAA
- Reduced motion support

## 📄 Licence

© 2026 Les Deux Soeurs. Tous droits réservés.

## 🤝 Contact

- Email : contact@lesdeuxsoeurs.fr
- Instagram : @lesdeuxsoeurs
- Téléphone : 01 23 45 67 89

---

Fait avec ♥ à Paris

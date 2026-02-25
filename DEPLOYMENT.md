# 🚀 Guide de Déploiement et Personnalisation

## 📋 Prérequis

- Node.js 18+ installé
- npm ou yarn
- Un compte Vercel (recommandé) ou autre plateforme de déploiement

## 🎨 Personnalisation du Design

### Modifier les Couleurs

Éditez `tailwind.config.ts` et `app/globals.css` pour changer la palette :

```typescript
// tailwind.config.ts
colors: {
  bg: '#FFF5F8',           // Fond principal
  accent: '#FF69B4',       // Couleur d'accentRose vif
  // Modifiez selon vos préférences
}
```

### Changer les Polices

Dans `app/layout.tsx`, remplacez les imports de polices :

```typescript
import { VotrePolice } from 'next/font/google';

const votrePolice = VotrePolice({
  subsets: ['latin'],
  variable: '--font-custom',
});
```

### Ajuster les Animations

- **Vitesse** : Modifiez les `duration` dans les composants d'animation
- **Délais** : Ajustez les `delay` et `stagger` values
- **Désactiver** : Supprimez les composants d'animation si non souhaités

## 🖼️ Ajouter vos Images

### Images de Collections

Placez vos photos dans `/public/images/collections/` :

```
/public/images/collections/
  ├── enfant.jpg
  ├── adulte.jpg
  ├── baby-shower.jpg
  ├── princesse.jpg
  ├── arches.jpg
  └── bouquets.jpg
```

Puis mettez à jour les chemins dans `components/sections/CollectionsSection.tsx`.

### Logo et Favicon

- Logo : `/public/logo.png`
- Favicon : `/public/favicon.ico`
- Apple Touch Icon : `/public/apple-touch-icon.png`
- Icônes PWA : `/public/icon-192.png` et `/public/icon-512.png`

### Open Graph Image

Créez une image 1200x630px et placez-la dans `/public/og-image.jpg` pour les partages sociaux.

## 🌐 Configuration SEO

### Metadata par Page

Éditez le `metadata` dans chaque page :

```typescript
export const metadata: Metadata = {
  title: 'Votre Titre - Les Deux Soeurs',
  description: 'Votre description...',
};
```

### Sitemap

Le sitemap est généré automatiquement. Pour ajouter des pages :

Éditez `app/sitemap.ts` :

```typescript
{
  url: `${baseUrl}/nouvelle-page`,
  lastModified: new Date(),
  changeFrequency: 'weekly',
  priority: 0.8,
}
```

### Données Structurées

Modifiez `lib/structured-data.ts` avec vos vraies informations :

```typescript
telephone: '+33123456789',  // Votre numéro
email: 'contact@lesdeuxsoeurs.fr',  // Votre email
address: { /* Votre adresse */ }
```

## 📧 Configuration Email (Resend)

1. Créez un compte sur [resend.com](https://resend.com)
2. Obtenez votre API key
3. Créez `.env.local` :

```bash
RESEND_API_KEY=re_votre_clé_api
```

4. Créez `app/api/contact/route.ts` :

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { name, email, message } = await request.json();
  
  await resend.emails.send({
    from: 'contact@lesdeuxsoeurs.fr',
    to: 'votre-email@example.com',
    subject: `Nouveau message de ${name}`,
    html: `<p>${message}</p><p>De: ${email}</p>`,
  });

  return Response.json({ success: true });
}
```

5. Mettez à jour `components/sections/ContactSection.tsx` pour utiliser l'API.

## 🚀 Déploiement sur Vercel

### Méthode Rapide

1. Poussez votre code sur GitHub
2. Connectez-vous sur [vercel.com](https://vercel.com)
3. Cliquez "Import Project"
4. Sélectionnez votre repo GitHub
5. Vercel détecte automatiquement Next.js
6. Cliquez "Deploy" !

### Variables d'Environnement

Dans les paramètres Vercel, ajoutez :

```
RESEND_API_KEY=votre_clé
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
```

### Domaine Personnalisé

1. Dans Vercel Settings → Domains
2. Ajoutez votre domaine
3. Configurez les DNS selon les instructions

## 📱 Performance & Optimisations

### Images

- Utilisez toujours `next/image` pour les images
- Formats recommandés : WebP, AVIF
- Tailles optimales : 1920x1080 max pour les héros

### Fonts

Les polices Google Fonts sont automatiquement optimisées par Next.js.

### Lighthouse Score

Pour tester :

```bash
npm run build
npm start
# Ouvrez Chrome DevTools → Lighthouse
```

Cibles :
- Performance : 95+
- Accessibility : 100
- Best Practices : 100
- SEO : 100

## 🎯 Modifications Courantes

### Changer les Textes

Tous les textes sont dans les composants. Recherchez et remplacez :

```bash
# Exemple : changer le numéro de téléphone
grep -r "01 23 45 67 89" src/
```

### Ajouter une Collection

1. Ajoutez l'item dans `collections` array de `CollectionsSection.tsx`
2. Ajoutez l'image correspondante
3. Créez éventuellement une page dédiée dans `app/collections/[slug]/`

### Modifier le Footer

Éditez `components/sections/Footer.tsx` pour :
- Ajouter/supprimer des liens
- Changer les réseaux sociaux
- Modifier le texte de copyright

### Ajouter une Page

```bash
# Créez le fichier
mkdir app/nouvelle-page
touch app/nouvelle-page/page.tsx
```

Structure de base :

```typescript
import FloatingPetals from '@/components/animations/FloatingPetals';
import Footer from '@/components/sections/Footer';

export const metadata = {
  title: 'Nouvelle Page - Les Deux Soeurs',
};

export default function NouvellePage() {
  return (
    <main className="relative min-h-screen">
      <FloatingPetals />
      {/* Votre contenu */}
      <Footer />
    </main>
  );
}
```

## 🐛 Debugging

### Erreurs de Build

```bash
npm run build
# Lisez les erreurs TypeScript
```

### Erreurs Runtime

Consultez la console du navigateur et les logs du serveur.

### TypeScript Errors

```bash
npm run type-check
```

## 📦 Scripts Disponibles

```bash
npm run dev          # Développement
npm run build        # Build production
npm start            # Serveur production
npm run lint         # Linter ESLint
npm run type-check   # Vérification TypeScript
```

## 🔧 Support & Maintenance

### Mises à Jour

```bash
# Mettre à jour les dépendances
npm update

# Vérifier les versions obsolètes
npm outdated
```

### Backup

Sauvegardez régulièrement votre code sur GitHub.

## 📞 Besoin d'Aide ?

- Documentation Next.js : [nextjs.org/docs](https://nextjs.org/docs)
- Documentation Tailwind : [tailwindcss.com/docs](https://tailwindcss.com/docs)
- GSAP Docs : [gsap.com/docs](https://gsap.com/docs)
- Framer Motion : [framer.com/motion](https://www.framer.com/motion/)

---

Bon déploiement ! ✨🎈

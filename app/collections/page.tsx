import type { Metadata } from 'next';
import FloatingPetals from '@/components/animations/FloatingPetals';
import Header from '@/components/ui/Header';
import Footer from '@/components/sections/Footer';
import BlurText from '@/components/animations/BlurText';
import SparklesCard from '@/components/ui/SparklesCard';
import MagicButton from '@/components/ui/MagicButton';
import { ArrowRight, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nos Collections - Les Deux Soeurs | Ballons & Décoration Premium',
  description: 'Découvrez toutes nos collections de ballons : anniversaires enfants et adultes, baby shower, mariages, thèmes princesse et plus encore.',
};

const collections = [
  {
    title: 'Anniversaire Enfant - Licorne',
    description: 'Un monde féerique rose et violet avec ballons licorne, arc-en-ciel et étoiles scintillantes.',
    price: 'À partir de 89€',
    features: ['Arche de ballons', 'Ballons personnalisés', 'Accessoires déco'],
  },
  {
    title: 'Anniversaire Enfant - Super-Héros',
    description: 'Pour les petits héros ! Thème dynamique avec masques, capes et ballons aux couleurs vibrantes.',
    price: 'À partir de 89€',
    features: ['Composition thématique', 'Ballons mylar géants', 'Photobooth'],
  },
  {
    title: 'Anniversaire Adulte - Élégance Or & Rose',
    description: 'Sophistication et raffinement avec une palette or rose et champagne.',
    price: 'À partir de 129€',
    features: ['Arche premium', 'Ballons métalliques', 'Déco table'],
  },
  {
    title: 'Baby Shower - Douceur Pastel',
    description: 'Tendresse et poésie avec des tons pastel, nuages et étoiles douces.',
    price: 'À partir de 99€',
    features: ['Guirlande de ballons', 'Ballons confettis', 'Révélation sexe option'],
  },
  {
    title: 'Mariage - Romance Blanche',
    description: 'Élégance pure avec ballons blancs, pêche et or pour votre jour J.',
    price: 'À partir de 199€',
    features: ['Installation complète', 'Arche cérémonie', 'Centre de table'],
  },
  {
    title: 'Thème Princesse',
    description: 'Réalisez les rêves de princesse avec couronnes, roses et paillettes.',
    price: 'À partir de 95€',
    features: ['Château de ballons', 'Ballons couronne', 'Accessoires fairy'],
  },
  {
    title: 'Tropical & Exotique',
    description: 'Évadez-vous avec flamants roses, feuilles de palmier et couleurs vibrantes.',
    price: 'À partir de 110€',
    features: ['Arche tropicale', 'Ballons géants', 'Déco feuillage'],
  },
  {
    title: 'Halloween Magique',
    description: 'Frissons colorés avec citrouilles, fantômes mignons et orange éclatant.',
    price: 'À partir de 85€',
    features: ['Décor thématique', 'Ballons phosphorescents', 'Toiles d\'araignée'],
  },
  {
    title: 'Noël Enchanté',
    description: 'Magie hivernale avec rouge, or, blanc et touches de sapin festif.',
    price: 'À partir de 120€',
    features: ['Sapin de ballons', 'Guirlandes festives', 'Déco table'],
  },
];

export default function CollectionsPage() {
  return (
    <main className="relative min-h-screen">
      <FloatingPetals />
      <Header />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-fairy">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-display font-bold gradient-text mb-6">
            Nos Collections
          </h1>
          <BlurText
            text="Chaque collection est une invitation au rêve, pensée avec amour pour sublimer vos moments précieux"
            className="text-xl text-muted max-w-3xl mx-auto"
          />
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24 bg-bg relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <SparklesCard key={index}>
                <div className="flex flex-col h-full">
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-bold text-text mb-3">
                      {collection.title}
                    </h3>
                    <p className="text-muted mb-4">{collection.description}</p>
                    
                    <ul className="space-y-2 mb-6">
                      {collection.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted">
                          <Star className="w-4 h-4 text-gold fill-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-accent-3/30">
                    <p className="text-2xl font-bold gradient-text mb-4">{collection.price}</p>
                    <MagicButton variant="outline" className="w-full py-2 text-base">
                      <span className="flex items-center justify-center gap-2">
                        Commander
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </MagicButton>
                  </div>
                </div>
              </SparklesCard>
            ))}
          </div>

          {/* Custom Request */}
          <div className="mt-16 text-center">
            <div className="glass-rose rounded-3xl p-12 max-w-3xl mx-auto">
              <h2 className="text-3xl font-display font-bold text-text mb-4">
                Création Sur-Mesure
              </h2>
              <p className="text-muted mb-8">
                Vous avez un projet unique en tête ? Nous créons des compositions 100% personnalisées selon vos envies, votre thème et votre budget.
              </p>
              <MagicButton variant="primary">
                Demander un Devis Personnalisé
              </MagicButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

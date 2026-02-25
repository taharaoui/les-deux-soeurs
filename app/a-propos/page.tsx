import type { Metadata } from 'next';
import FloatingPetals from '@/components/animations/FloatingPetals';
import Header from '@/components/ui/Header';
import Footer from '@/components/sections/Footer';
import BlurText from '@/components/animations/BlurText';
import FlowerBurst from '@/components/animations/FlowerBurst';
import { Heart, Sparkles, Leaf, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const metadata: Metadata = {
  title: 'À Propos - Les Deux Soeurs | Notre Histoire',
  description: 'Découvrez l\'histoire de Les Deux Soeurs, deux sœurs passionnées qui créent des décorations de ballons féeriques pour vos moments magiques.',
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen">
      <FloatingPetals />
      <Header />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-fairy">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-display font-bold gradient-text mb-6">
            Notre Histoire
          </h1>
          <BlurText
            text="Deux sœurs, une passion commune : créer de la magie avec des ballons"
            className="text-xl text-muted max-w-3xl mx-auto"
          />
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-bg relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Image placeholder */}
            <div className="relative h-96 rounded-3xl overflow-hidden mb-12 bg-gradient-rose">
              <div className="absolute inset-0 flex items-center justify-center">
                <Heart className="w-64 h-64 text-white/20" strokeWidth={1} />
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-text leading-relaxed mb-6">
                Tout a commencé par un rire d'enfant et des ballons qui flottaient vers le ciel. 
                Nous sommes <span className="font-bold gradient-text">Emma et Léa</span>, deux sœurs 
                qui ont grandi en organisant des fêtes pour notre famille et nos amis. Chaque anniversaire, 
                chaque célébration était une occasion de créer de la joie.
              </p>

              <p className="text-lg text-text leading-relaxed mb-6">
                En 2022, nous avons décidé de transformer notre passion en métier. <span className="font-bold gradient-text">Les Deux Sœurs</span> est 
                né de notre désir de partager cette magie avec le plus grand nombre. Nous croyons que 
                chaque fête mérite d'être extraordinaire, que chaque moment de célébration doit être 
                inoubliable.
              </p>

              <p className="text-lg text-text leading-relaxed mb-12">
                Aujourd'hui, nous créons des compositions de ballons sur-mesure qui racontent des histoires, 
                qui font briller les yeux et qui créent des souvenirs. Chaque création est unique, pensée 
                avec amour et réalisée avec des matériaux de qualité premium.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-br from-lavender/30 via-surface/50 to-peach/30 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold gradient-text mb-6">
              Nos Valeurs
            </h2>
            <BlurText
              text="Ce qui guide chacune de nos créations"
              className="text-xl text-muted"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Sparkles,
                title: 'Créativité',
                description: 'Chaque projet est une toile blanche où nous donnons vie à vos rêves les plus colorés.',
              },
              {
                icon: Heart,
                title: 'Passion',
                description: 'Nous aimons ce que nous faisons et ça se voit dans chaque détail de nos créations.',
              },
              {
                icon: Leaf,
                title: 'Éco-Responsabilité',
                description: 'Ballons biodégradables et démarche respectueuse de l\'environnement.',
              },
              {
                icon: Users,
                title: 'Proximité',
                description: 'Une relation humaine et chaleureuse avec chacun de nos clients.',
              },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-rose flex items-center justify-center mx-auto">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <FlowerBurst
                      size={50}
                      color="#F4C430"
                      className="absolute -bottom-2 -right-2"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-text mb-3">{value.title}</h3>
                  <p className="text-muted">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Balloons */}
      <section className="py-24 bg-bg relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-display font-bold gradient-text mb-8">
              Pourquoi les Ballons ?
            </h2>
            <div className="space-y-6 text-lg text-muted leading-relaxed">
              <p>
                Les ballons, c'est l'enfance. C'est la légèreté. C'est la joie pure qui flotte 
                dans l'air et qui fait sourire petits et grands.
              </p>
              <p>
                Mais pour nous, les ballons sont bien plus que de simples décorations. Ce sont 
                des vecteurs d'émotions, des créateurs d'ambiance, des artisans de magie. 
                Un ballon qui monte vers le ciel, c'est un rêve qui s'envole.
              </p>
              <p className="font-semibold gradient-text text-xl">
                Nous croyons que chaque fête mérite sa touche de féerie, et les ballons sont 
                notre baguette magique préférée. ✨
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

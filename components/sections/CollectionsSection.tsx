'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import SparklesCard from '@/components/ui/SparklesCard';
import BlurText from '@/components/animations/BlurText';
import { ArrowRight, Cake, PartyPopper, Baby, Crown, Shapes, Gift } from 'lucide-react';
import Image from 'next/image';

const collections = [
  {
    icon: Cake,
    title: 'Anniversaire Enfant',
    description: 'Ballons licorne, arc-en-ciel et thèmes féeriques pour une fête magique',
    image: '/images/collections/enfant.jpg',
    color: '#FFB6C1',
  },
  {
    icon: PartyPopper,
    title: 'Anniversaire Adulte',
    description: 'Élégance et raffinement avec nos compositions or et rose',
    image: '/images/collections/adulte.jpg',
    color: '#FF69B4',
  },
  {
    icon: Baby,
    title: 'Baby Shower',
    description: 'Douceur pastel et tendresse pour accueillir bébé',
    image: '/images/collections/baby-shower.jpg',
    color: '#E6D5FF',
  },
  {
    icon: Crown,
    title: 'Thème Princesse',
    description: 'Réalisez les rêves de princesse avec nos décors féeriques',
    image: '/images/collections/princesse.jpg',
    color: '#FF1493',
  },
  {
    icon: Shapes,
    title: 'Arches & Installations',
    description: 'Créations architecturales spectaculaires pour événements',
    image: '/images/collections/arches.jpg',
    color: '#F4C430',
  },
  {
    icon: Gift,
    title: 'Bouquets de Ballons',
    description: 'Bouquets personnalisés pour sublimer chaque moment',
    image: '/images/collections/bouquets.jpg',
    color: '#FFDAB9',
  },
];

export default function CollectionsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 bg-bg">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            Nos Collections Magiques
          </motion.h2>
          <BlurText
            text="Découvrez nos univers enchantés, conçus avec amour pour chaque occasion spéciale"
            className="text-xl text-muted max-w-3xl mx-auto"
          />
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => {
            const Icon = collection.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <SparklesCard className="h-full group cursor-pointer">
                  {/* Image */}
                  <div className="relative h-64 mb-6 rounded-2xl overflow-hidden bg-surface">
                    <div 
                      className="absolute inset-0 bg-gradient-to-br from-accent-3/20 to-accent/20 group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundColor: collection.color + '20' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon className="w-24 h-24 text-white/80" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-2xl font-display font-bold text-text mb-3">
                      {collection.title}
                    </h3>
                    <p className="text-muted mb-4">{collection.description}</p>
                    <div className="flex items-center text-accent font-semibold group-hover:gap-3 gap-2 transition-all">
                      <span>Voir plus</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </SparklesCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

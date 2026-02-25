'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import FlowerBurst from '@/components/animations/FlowerBurst';
import BlurText from '@/components/animations/BlurText';
import { Star, Palette, Truck, Users, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Star,
    title: 'Ballons Haut de Gamme',
    description: 'Latex premium et mylar de qualité exceptionnelle, résistants et durables',
  },
  {
    icon: Palette,
    title: 'Designs Uniques',
    description: 'Créations personnalisées selon vos envies et votre thème',
  },
  {
    icon: Truck,
    title: 'Installation Professionnelle',
    description: 'Livraison et installation soignée par notre équipe experte',
  },
  {
    icon: Sparkles,
    title: 'Livraison Soignée',
    description: 'Ballons gonflés à domicile avec garantie 24h',
  },
  {
    icon: Users,
    title: 'Conseil Personnalisé',
    description: 'Accompagnement sur-mesure pour réaliser vos rêves',
  },
];

export default function WhyUsSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-lavender/30 via-surface/50 to-peach/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[500px] rounded-3xl overflow-hidden bg-gradient-rose">
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-64 h-64 text-white/30" strokeWidth={1} />
              </div>
            </div>
            
            {/* Decorative flower */}
            <FlowerBurst 
              size={120} 
              color="#FF69B4" 
              className="absolute -top-10 -right-10"
            />
            <FlowerBurst 
              size={100} 
              color="#FFB6C1" 
              className="absolute -bottom-8 -left-8"
            />
          </motion.div>

          {/* Right - Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6">
              Notre Magie
            </h2>
            <BlurText
              text="Découvrez ce qui fait de Les Deux Sœurs votre partenaire idéal pour créer des moments inoubliables"
              className="text-lg text-muted mb-12"
            />

            <div className="space-y-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex gap-4 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex-shrink-0 relative">
                      <div className="w-14 h-14 rounded-xl bg-gradient-rose flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <FlowerBurst 
                        size={40} 
                        color="#F4C430" 
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-bold text-text mb-2">{feature.title}</h3>
                      <p className="text-muted">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

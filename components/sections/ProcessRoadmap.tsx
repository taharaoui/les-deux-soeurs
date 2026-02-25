'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import FlowerBurst from '@/components/animations/FlowerBurst';
import BlurText from '@/components/animations/BlurText';
import { MessageCircle, Palette, Truck, PartyPopper } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    title: 'Partagez votre Rêve',
    description: 'Racontez-nous votre vision et vos envies pour cette fête spéciale',
  },
  {
    icon: Palette,
    title: 'Nous Créons la Magie',
    description: 'Nos artistes conçoivent votre décoration sur-mesure',
  },
  {
    icon: Truck,
    title: 'Livraison Enchantée',
    description: 'Installation professionnelle à votre domicile',
  },
  {
    icon: PartyPopper,
    title: 'Fête Inoubliable',
    description: 'Profitez d\'un moment magique et mémorable',
  },
];

export default function ProcessRoadmap() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-bg relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.h2
            className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            De votre Rêve à la Réalité
          </motion.h2>
          <BlurText
            text="Un processus simple et magique en 4 étapes"
            className="text-xl text-muted"
          />
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Dotted line */}
          <svg
            className="absolute top-24 left-0 w-full h-2 hidden lg:block"
            style={{ zIndex: 0 }}
          >
            <motion.line
              x1="10%"
              y1="1"
              x2="90%"
              y2="1"
              stroke="#FF69B4"
              strokeWidth="3"
              strokeDasharray="10,10"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          </svg>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  {/* Step number & icon */}
                  <div className="relative mb-6">
                    <motion.div
                      className="w-24 h-24 rounded-full bg-gradient-rose flex items-center justify-center shadow-rose-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold flex items-center justify-center text-white font-bold text-sm shadow-gold">
                      {index + 1}
                    </div>

                    {/* Flower burst */}
                    <FlowerBurst
                      size={60}
                      color="#F4C430"
                      className="absolute -bottom-4 -right-4"
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-bold text-text mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted text-sm">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

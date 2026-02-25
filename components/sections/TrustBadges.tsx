'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { Sparkles, Award, Leaf, ShieldCheck } from 'lucide-react';
import BlurText from '@/components/animations/BlurText';

const badges = [
  {
    icon: Sparkles,
    title: 'Créations Sur-Mesure',
    description: 'Designs uniques adaptés à vos envies',
  },
  {
    icon: Award,
    title: 'Qualité Premium',
    description: 'Ballons haut de gamme certifiés',
  },
  {
    icon: Leaf,
    title: 'Eco-Responsable',
    description: 'Matériaux biodégradables',
  },
  {
    icon: ShieldCheck,
    title: 'Satisfaction Garantie',
    description: '98% de clients satisfaits',
  },
];

export default function TrustBadges() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section ref={ref} className="py-16 bg-surface/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/50 border border-accent-3/20 hover:border-accent/40 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-rose flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{badge.title}</h3>
                <p className="text-sm text-muted">{badge.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

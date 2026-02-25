'use client';

import SplitText from '@/components/animations/SplitText';
import BlurText from '@/components/animations/BlurText';
import ShimmerText from '@/components/animations/ShimmerText';
import RotatingText from '@/components/animations/RotatingText';
import FloatingBalloon from '@/components/animations/FloatingBalloon';
import MagicButton from '@/components/ui/MagicButton';
import ScrollIndicator from '@/components/ui/ScrollIndicator';
import { Sparkles, Clock, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const rotatingTexts = [
    'Des anniversaires inoubliables',
    'Des décorations féeriques',
    'Des souvenirs enchantés',
    'Des ballons extraordinaires',
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-fairy pt-20">
      {/* Floating Balloons */}
      <FloatingBalloon color="#FF69B4" size={100} className="top-20 left-[10%]" />
      <FloatingBalloon color="#FFB6C1" size={80} className="top-40 right-[15%]" />
      <FloatingBalloon color="#FF1493" size={90} className="bottom-32 left-[20%]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Title */}
          <SplitText
            text="Créez une Fête Magique"
            className="text-6xl md:text-8xl font-display font-bold mb-6"
          />

          {/* Subtitle with rotating text */}
          <div className="text-2xl md:text-4xl font-display mb-8 h-16">
            <RotatingText texts={rotatingTexts} className="text-accent-2" />
          </div>

          {/* Description */}
          <BlurText
            text="Transformez chaque célébration en un moment féerique avec nos créations de ballons sur-mesure. Les Deux Sœurs donnent vie à vos rêves les plus colorés."
            className="text-lg md:text-xl text-muted max-w-3xl mx-auto mb-12"
          />

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <MagicButton variant="primary">
              <ShimmerText text="Découvrir nos Créations" />
            </MagicButton>
            <MagicButton variant="outline">
              Devis Personnalisé
            </MagicButton>
          </div>

          {/* KPI Badges */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 md:gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="flex items-center gap-2 glass-rose px-6 py-3 rounded-full">
              <Clock className="w-5 h-5 text-accent" />
              <span className="text-sm font-semibold">Livraison 24h</span>
            </div>
            <div className="flex items-center gap-2 glass-rose px-6 py-3 rounded-full">
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="text-sm font-semibold">Ballons Premium</span>
            </div>
            <div className="flex items-center gap-2 glass-rose px-6 py-3 rounded-full">
              <Heart className="w-5 h-5 text-accent-2" />
              <span className="text-sm font-semibold">Made with ♥</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
}

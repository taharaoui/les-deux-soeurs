'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import CountUpSparkle from '@/components/animations/CountUpSparkle';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sophie M.',
    event: 'Anniversaire 5 ans',
    rating: 5,
    text: 'Une décoration absolument magique ! Ma fille était émerveillée. Les ballons licorne étaient parfaits et ont tenu toute la journée. Service impeccable !',
    avatar: '👧',
  },
  {
    name: 'Julien & Marie',
    event: 'Baby Shower',
    rating: 5,
    text: 'Les Deux Sœurs ont transformé notre salon en un véritable conte de fées. Douceur, élégance et professionnalisme. Merci pour ces souvenirs !',
    avatar: '👶',
  },
  {
    name: 'Camille D.',
    event: 'Anniversaire 30 ans',
    rating: 5,
    text: 'J\'ai adoré ! Une arche de ballons or et rose absolument sublime. Tous mes invités m\'ont demandé où je les avais trouvées. Je recommande à 100% !',
    avatar: '🎉',
  },
  {
    name: 'Thomas R.',
    event: 'Demande en mariage',
    rating: 5,
    text: 'Un moment inoubliable grâce à leur décoration romantique. Elle a dit oui entourée de pétales et de ballons roses. Parfait du début à la fin !',
    avatar: '💍',
  },
];

const stats = [
  { value: 500, suffix: '+', label: 'Fêtes Réussies' },
  { value: 98, suffix: '%', label: 'Satisfaction' },
  { value: 50, suffix: '+', label: 'Thèmes' },
];

export default function SocialProof() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isInView } = useInView({ threshold: 0.2 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={ref} className="py-24 bg-gradient-fairy">
      <div className="container mx-auto px-4">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <CountUpSparkle
                end={stat.value}
                suffix={stat.suffix}
                duration={2.5}
                className="mb-2"
              />
              <p className="text-lg text-muted font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-center gradient-text mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          >
            Ils ont vécu la Magie
          </motion.h2>

          <div className="relative">
            {/* Navigation buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-rose flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-rose flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Testimonial card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="glass-rose rounded-3xl p-8 md:p-12"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg md:text-xl text-text text-center mb-8 italic">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-rose flex items-center justify-center text-2xl">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div>
                    <p className="font-bold text-text">{testimonials[currentIndex].name}</p>
                    <p className="text-sm text-muted">{testimonials[currentIndex].event}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-accent w-8' : 'bg-accent-3'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

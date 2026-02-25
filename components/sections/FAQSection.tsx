'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { Plus, Minus } from 'lucide-react';
import BlurText from '@/components/animations/BlurText';

const faqs = [
  {
    question: 'Combien de temps à l\'avance dois-je commander ?',
    answer: 'Nous recommandons de commander au moins 1 semaine à l\'avance pour les commandes personnalisées. Cependant, nous faisons notre maximum pour répondre aux demandes de dernière minute selon nos disponibilités.',
  },
  {
    question: 'Combien de temps les ballons restent-ils gonflés ?',
    answer: 'Nos ballons en latex de qualité premium tiennent de 12 à 24 heures. Les ballons en mylar peuvent tenir plusieurs jours voire semaines. Nous garantissons que vos ballons seront parfaits pendant toute votre fête.',
  },
  {
    question: 'Livrez-vous et installez-vous les décorations ?',
    answer: 'Oui ! Nous offrons un service complet de livraison et d\'installation professionnelle dans toute la région parisienne. Notre équipe s\'occupe de tout pour que vous puissiez profiter pleinement de votre événement.',
  },
  {
    question: 'Proposez-vous des ballons biodégradables ?',
    answer: 'Absolument ! Nous sommes engagées dans une démarche éco-responsable. Tous nos ballons en latex sont 100% biodégradables et fabriqués à partir de caoutchouc naturel.',
  },
  {
    question: 'Puis-je personnaliser ma commande ?',
    answer: 'Bien sûr ! C\'est notre spécialité. Nous créons des compositions sur-mesure adaptées à votre thème, vos couleurs préférées et votre budget. Chaque création est unique.',
  },
  {
    question: 'Quels sont vos tarifs ?',
    answer: 'Nos tarifs varient selon la complexité de la décoration, le nombre de ballons et les services choisis. Contactez-nous pour un devis personnalisé gratuit. Nous avons des options pour tous les budgets.',
  },
  {
    question: 'Que se passe-t-il en cas de problème le jour J ?',
    answer: 'Votre satisfaction est notre priorité. Nous offrons une garantie de remplacement et restons joignables le jour de votre événement pour toute urgence. Notre taux de satisfaction est de 98% !',
  },
  {
    question: 'Travaillez-vous pour les entreprises ?',
    answer: 'Oui ! Nous réalisons des décorations pour événements professionnels, lancements de produits, team buildings, et plus encore. Contactez-nous pour discuter de votre projet corporate.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className="py-24 bg-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.h2
              className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            >
              Questions Fréquentes
            </motion.h2>
            <BlurText
              text="Tout ce que vous devez savoir pour créer votre fête magique"
              className="text-xl text-muted"
            />
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-rose rounded-2xl overflow-hidden border border-accent-3/20"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-accent-3/10 transition-colors"
                >
                  <span className="font-bold text-text text-lg pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    {openIndex === index ? (
                      <Minus className="w-6 h-6 text-accent" />
                    ) : (
                      <Plus className="w-6 h-6 text-accent" />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-muted mb-4">Vous avez d'autres questions ?</p>
            <a
              href="#contact"
              className="text-accent font-semibold hover:text-accent-2 transition-colors inline-flex items-center gap-2"
            >
              Contactez-nous →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

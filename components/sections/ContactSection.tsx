'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import MagicButton from '@/components/ui/MagicButton';
import BlurText from '@/components/animations/BlurText';
import { Mail, Phone, Instagram, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user types
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Votre prénom est requis';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Votre email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Votre message est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Form submitted:', formData);
    
    // Reset form
    setFormData({ name: '', email: '', eventType: '', message: '' });
    setIsSubmitting(false);
    
    // Show success message (you can add a toast notification here)
    alert('Merci ! Nous vous répondrons très vite ! ✨');
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-gradient-fairy relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.h2
              className="text-5xl md:text-6xl font-display font-bold gradient-text mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            >
              Prête à Créer la Magie ?
            </motion.h2>
            <BlurText
              text="Partagez-nous votre rêve et transformons-le en réalité féerique"
              className="text-xl text-muted"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <h3 className="text-2xl font-display font-bold text-text mb-6">
                  Contactez-nous
                </h3>
                
                <div className="space-y-4">
                  <a
                    href="mailto:contact@lesdeuxsoeurs.fr"
                    className="flex items-center gap-4 p-4 rounded-xl glass-rose hover:bg-accent-3/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-rose flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-text">Email</p>
                      <p className="text-muted text-sm">contact@lesdeuxsoeurs.fr</p>
                    </div>
                  </a>

                  <a
                    href="tel:+33123456789"
                    className="flex items-center gap-4 p-4 rounded-xl glass-rose hover:bg-accent-3/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-rose flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-text">Téléphone</p>
                      <p className="text-muted text-sm">01 23 45 67 89</p>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/lesdeuxsoeurs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl glass-rose hover:bg-accent-3/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-rose flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-text">Instagram</p>
                      <p className="text-muted text-sm">@lesdeuxsoeurs</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-text mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl glass-rose border ${
                      errors.name ? 'border-red-400' : 'border-accent-3/30'
                    } focus:border-accent focus:outline-none transition-colors`}
                    placeholder="Votre prénom"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-text mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl glass-rose border ${
                      errors.email ? 'border-red-400' : 'border-accent-3/30'
                    } focus:border-accent focus:outline-none transition-colors`}
                    placeholder="votre@email.fr"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="eventType" className="block text-sm font-semibold text-text mb-2">
                    Type d'événement
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl glass-rose border border-accent-3/30 focus:border-accent focus:outline-none transition-colors"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="anniversaire-enfant">Anniversaire Enfant</option>
                    <option value="anniversaire-adulte">Anniversaire Adulte</option>
                    <option value="baby-shower">Baby Shower</option>
                    <option value="mariage">Mariage</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-text mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl glass-rose border ${
                      errors.message ? 'border-red-400' : 'border-accent-3/30'
                    } focus:border-accent focus:outline-none transition-colors resize-none`}
                    placeholder="Parlez-nous de votre projet..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <MagicButton
                  variant="primary"
                  className="w-full"
                >
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer la Magie ✨'}
                </MagicButton>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <motion.a
        href="https://wa.me/33123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-accent rounded-full shadow-rose-lg flex items-center justify-center z-50 hover:scale-110 transition-transform"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <motion.div
          className="absolute inset-0 rounded-full bg-accent"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.a>
    </section>
  );
}

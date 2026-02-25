'use client';

import { Heart, Instagram, Facebook, Mail } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import MagicButton from '@/components/ui/MagicButton';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
    alert('Merci ! Vous êtes inscrite à notre newsletter magique ! ✨');
  };

  return (
    <footer className="bg-surface-2 border-t border-accent-3/30">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-script text-accent-2 mb-4">Les Deux Sœurs</h3>
            <p className="text-muted text-sm mb-6">
              Créons ensemble des moments magiques et inoubliables pour toutes vos célébrations.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/lesdeuxsoeurs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-rose flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://facebook.com/lesdeuxsoeurs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-rose flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="mailto:contact@lesdeuxsoeurs.fr"
                className="w-10 h-10 rounded-full bg-gradient-rose flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-text mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/collections" className="text-muted hover:text-accent transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-muted hover:text-accent transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-muted hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-muted hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-text mb-4">Informations</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/cgv" className="text-muted hover:text-accent transition-colors">
                  CGV
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="text-muted hover:text-accent transition-colors">
                  Mentions Légales
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="text-muted hover:text-accent transition-colors">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/livraison" className="text-muted hover:text-accent transition-colors">
                  Livraison
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-text mb-4">Newsletter Magique</h4>
            <p className="text-muted text-sm mb-4">
              Recevez nos inspirations et offres exclusives
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.fr"
                className="w-full px-4 py-2 rounded-lg glass-rose border border-accent-3/30 focus:border-accent focus:outline-none text-sm"
                required
              />
              <button
                type="submit"
                className="w-full px-4 py-2 rounded-lg bg-gradient-rose text-white font-semibold text-sm hover:shadow-rose transition-all"
              >
                S'inscrire ✨
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-accent-3/20 text-center">
          <p className="text-muted text-sm flex items-center justify-center gap-2">
            © 2026 Les Deux Sœurs. Fait avec
            <Heart className="w-4 h-4 fill-accent text-accent" />
            à Paris
          </p>
        </div>
      </div>
    </footer>
  );
}

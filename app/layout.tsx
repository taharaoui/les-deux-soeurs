import type { Metadata } from 'next';
import { Nunito, Comfortaa, Pacifico } from 'next/font/google';
import './globals.css';
import { organizationStructuredData } from '@/lib/structured-data';

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
  weight: ['300', '400', '600', '700', '800'],
});

const comfortaa = Comfortaa({
  subsets: ['latin'],
  variable: '--font-comfortaa',
  display: 'swap',
  weight: ['300', '400', '600', '700'],
});

const pacifico = Pacifico({
  subsets: ['latin'],
  variable: '--font-pacifico',
  display: 'swap',
  weight: ['400'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://lesdeuxsoeurs.fr'),
  title: 'Les Deux Soeurs - Créez une Fête Magique | Ballons & Décoration Premium',
  description: 'Boutique de décoration spécialisée en ballons d\'anniversaire à Paris. Créations sur-mesure, installations féeriques et ballons premium pour des fêtes inoubliables.',
  keywords: ['ballons anniversaire', 'décoration fête', 'ballons Paris', 'baby shower', 'anniversaire enfant', 'décoration événement'],
  authors: [{ name: 'Les Deux Soeurs' }],
  creator: 'Les Deux Soeurs',
  publisher: 'Les Deux Soeurs',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://lesdeuxsoeurs.fr',
    siteName: 'Les Deux Soeurs',
    title: 'Les Deux Soeurs - Créez une Fête Magique',
    description: 'Boutique de décoration spécialisée en ballons d\'anniversaire. Créations féeriques et sur-mesure.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Les Deux Soeurs - Ballons & Décoration Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Les Deux Soeurs - Créez une Fête Magique',
    description: 'Boutique de décoration spécialisée en ballons d\'anniversaire premium',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${nunito.variable} ${comfortaa.variable} ${pacifico.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}

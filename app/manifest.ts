import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Les Deux Soeurs - Ballons & Décoration Premium',
    short_name: 'Les Deux Soeurs',
    description: 'Créez une fête magique avec nos ballons et décorations premium sur-mesure',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF5F8',
    theme_color: '#FF69B4',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

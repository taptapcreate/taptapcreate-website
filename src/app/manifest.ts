import type { MetadataRoute } from 'next';
import { STUDIO } from '@/data/apps';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${STUDIO.name} — Mobile & Mac AI, Creative & Productivity Apps`,
    short_name: STUDIO.name,
    description: STUDIO.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#090d16',
    theme_color: '#7c3aed',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}

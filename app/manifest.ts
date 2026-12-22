import { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Rob Fraser',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: "#f6f3ee",
    theme_color: '#1e3a2f',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
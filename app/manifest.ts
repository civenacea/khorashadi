import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Seyed Ali Khorashadizadeh — Civil Engineer & Senior Architect',
    short_name: 'Khorashadizadeh',
    description:
      'Official website of Seyed Ali Khorashadizadeh, civil engineer, senior architect and construction supervision professional.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#090909',
    theme_color: '#090909',
    lang: 'fa',
    dir: 'rtl',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/brand/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}

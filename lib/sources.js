// Konfigurasi sumber RSS berita gaming
export const RSS_SOURCES = [
  {
    id: 'gamebrott',
    name: 'Gamebrott',
    url: 'https://gamebrott.com/feed',
    lang: 'id',
    color: '#e63946',
    logo: 'https://gamebrott.com/wp-content/uploads/2017/12/cropped-Gamebrott-logo-small-black-32x32.png',
  },
  {
    id: 'jagatplay',
    name: 'JagatPlay',
    url: 'https://jagatplay.com/feed',
    lang: 'id',
    color: '#ff6b35',
    logo: null,
  },
  {
    id: 'kotaku',
    name: 'Kotaku',
    url: 'https://kotaku.com/rss',
    lang: 'en',
    color: '#ffd60a',
    logo: null,
  },
]

// Kategori yang dikenal (untuk filter)
export const KNOWN_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'berita', label: 'Berita', keywords: ['berita', 'news', 'industry news'] },
  { id: 'review', label: 'Review', keywords: ['review'] },
  { id: 'guide', label: 'Guide', keywords: ['guide', 'tips', 'cara'] },
  { id: 'feature', label: 'Feature', keywords: ['feature', 'opini', 'editorial'] },
  { id: 'hardware', label: 'Hardware', keywords: ['hardware', 'gaming hardware', 'peripheral'] },
]

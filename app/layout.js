import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'BacaBeritaGame.id - Portal Berita Gaming Terlengkap',
  description:
    'Baca berita gaming terbaru dari berbagai sumber terpercaya. Review game, guide, tips dan trik, berita industri game terkini.',
  keywords: 'berita game, gaming news, review game, guide game, gamebrott, jagatplay, kotaku',
  openGraph: {
    title: 'BacaBeritaGame.id',
    description: 'Portal Berita Gaming Terlengkap di Indonesia',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

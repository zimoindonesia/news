export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-dark-border bg-dark-card mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎮</span>
              <span className="font-heading font-bold text-lg text-white">
                BacaBeritaGame<span className="text-primary">.id</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Portal agregator berita gaming terlengkap. Semua berita game terkini dari berbagai sumber terpercaya dalam satu tempat.
            </p>
          </div>

          {/* Sumber berita */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Sumber Berita</h4>
            <ul className="space-y-2">
              {[
                { name: 'Gamebrott.com', url: 'https://gamebrott.com', flag: '🇮🇩' },
                { name: 'JagatPlay.com', url: 'https://jagatplay.com', flag: '🇮🇩' },
                { name: 'Kotaku.com', url: 'https://kotaku.com', flag: '🌐' },
              ].map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-primary flex items-center gap-2 transition-colors"
                  >
                    <span>{src.flag}</span>
                    <span>{src.name}</span>
                    <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Tentang</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              BacaBeritaGame.id adalah agregator berita yang menampilkan konten dari RSS feed resmi masing-masing sumber. Semua hak cipta artikel milik masing-masing penerbit. Klik artikel untuk membaca di website aslinya.
            </p>
          </div>
        </div>

        <div className="border-t border-dark-border/50 mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-600">
            © {year} BacaBeritaGame.id — Dibuat dengan ❤️ untuk gamer Indonesia
          </p>
          <p className="text-xs text-gray-600">
            Konten diperbarui otomatis setiap jam
          </p>
        </div>
      </div>
    </footer>
  )
}

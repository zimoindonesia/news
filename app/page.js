'use client'

import { useState, useEffect, useMemo } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CategoryFilter from '@/components/CategoryFilter'
import { NewsCard, NewsCardHero } from '@/components/NewsCard'
import SkeletonCard from '@/components/SkeletonCard'
import { filterByCategory, searchArticles } from '@/lib/rss'

export default function HomePage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeSource, setActiveSource] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const ITEMS_PER_PAGE = 12

  // Fetch berita dari API
  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      setError(null)
      try {
        const sourceParam = activeSource ? `&source=${activeSource}` : ''
        const res = await fetch(`/api/news?limit=80${sourceParam}`, {
          next: { revalidate: 3600 },
        })
        if (!res.ok) throw new Error('Gagal mengambil berita')
        const data = await res.json()
        setArticles(data.articles || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
    // Auto refresh setiap 30 menit
    const interval = setInterval(fetchNews, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [activeSource])

  // Reset halaman saat filter berubah
  useEffect(() => {
    setPage(1)
  }, [activeCategory, searchQuery, activeSource])

  // Filter & search artikel
  const filteredArticles = useMemo(() => {
    let result = articles
    result = filterByCategory(result, activeCategory)
    result = searchArticles(result, searchQuery)
    return result
  }, [articles, activeCategory, searchQuery])

  const heroArticle = filteredArticles[0]
  const sideArticles = filteredArticles.slice(1, 4)
  const gridArticles = filteredArticles.slice(4)

  const paginatedGrid = gridArticles.slice(0, page * ITEMS_PER_PAGE)
  const hasMore = paginatedGrid.length < gridArticles.length

  const handleSourceFilter = (sourceId) => {
    setActiveSource(sourceId)
    setActiveCategory('all')
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark">
      <Header
        onSearch={setSearchQuery}
        onSourceFilter={handleSourceFilter}
        activeSource={activeSource}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        {/* Status bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${loading ? 'bg-accent-yellow animate-pulse' : 'bg-green-500'}`} />
            <span className="text-xs text-gray-500">
              {loading ? 'Memuat berita...' : `${filteredArticles.length} artikel ditemukan`}
            </span>
          </div>
          {searchQuery && (
            <p className="text-sm text-gray-400">
              Hasil pencarian: <span className="text-white font-medium">"{searchQuery}"</span>
            </p>
          )}
        </div>

        {/* Category filter */}
        <div className="mb-5">
          <CategoryFilter activeCategory={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* Error state */}
        {error && !loading && (
          <div className="bg-red-900/20 border border-red-800/50 rounded-lg p-4 mb-6 text-center">
            <p className="text-red-400 text-sm">⚠️ {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-xs text-red-300 underline hover:text-red-200"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="space-y-6">
            {/* Hero skeleton */}
            <div className="h-[420px] bg-dark-card border border-dark-border rounded-xl animate-pulse" />
            {/* Grid skeletons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        {!loading && filteredArticles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🎮</p>
            <p className="text-gray-400 text-lg">Tidak ada berita ditemukan</p>
            <p className="text-gray-600 text-sm mt-1">Coba ubah filter atau kata kunci pencarian</p>
          </div>
        )}

        {!loading && filteredArticles.length > 0 && (
          <div className="space-y-8 animate-fade-in">
            {/* === HERO SECTION === */}
            <section>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Artikel utama (besar) */}
                <div className="lg:col-span-2">
                  <NewsCardHero article={heroArticle} />
                </div>

                {/* Artikel sampingan */}
                <div className="flex flex-col gap-3">
                  <h3 className="section-title text-sm">Artikel Terbaru</h3>
                  {sideArticles.map((article) => (
                    <NewsCard key={article.id} article={article} compact />
                  ))}
                </div>
              </div>
            </section>

            {/* === GRID BERITA === */}
            {gridArticles.length > 0 && (
              <section>
                <h2 className="section-title mb-4">
                  {searchQuery ? `Hasil: "${searchQuery}"` : activeCategory !== 'all' ? `Kategori: ${activeCategory}` : 'Semua Berita'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {paginatedGrid.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>

                {/* Load more */}
                {hasMore && (
                  <div className="text-center mt-8">
                    <button
                      onClick={() => setPage((p) => p + 1)}
                      className="px-8 py-3 bg-dark-card border border-dark-border hover:border-primary text-gray-300 hover:text-white rounded-lg text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary/10"
                    >
                      Muat Lebih Banyak ({gridArticles.length - paginatedGrid.length} artikel lagi)
                    </button>
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

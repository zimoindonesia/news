'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { formatDistanceToNow } from 'date-fns'
import { id } from 'date-fns/locale'
import DOMPurify from 'dompurify' // We need this to safely render HTML

function timeAgo(dateStr) {
  try {
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return ''
    return formatDistanceToNow(date, { addSuffix: true, locale: id })
  } catch {
    return ''
  }
}

export default function ArticlePage() {
  const searchParams = useSearchParams()
  const articleUrl = searchParams.get('url')
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const router = useRouter()

  useEffect(() => {
    if (!articleUrl) {
      setError("URL artikel tidak valid")
      setLoading(false)
      return
    }

    const fetchArticle = async () => {
      setLoading(true)
      try {
        const res = await fetch(`/api/article?url=${encodeURIComponent(articleUrl)}`)
        if (!res.ok) throw new Error('Gagal mengambil detail artikel')
        const data = await res.json()
        setArticle(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [articleUrl])

  // Sanitasi HTML sebelum di render untuk keamanan (mencegah XSS)
  const createMarkup = (html) => {
    return {
      __html: DOMPurify.sanitize(html, {
        ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'img', 'br', 'div', 'span', 'blockquote', 'figure', 'figcaption'],
        ALLOWED_ATTR: ['href', 'src', 'alt', 'class', 'target', 'rel']
      })
    };
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
        <button 
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm"
        >
          ← Kembali ke Beranda
        </button>

        {loading && (
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-dark-card rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-dark-card rounded w-1/4 mb-8"></div>
            <div className="h-[400px] bg-dark-card rounded-xl mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-dark-card rounded w-full"></div>
              <div className="h-4 bg-dark-card rounded w-full"></div>
              <div className="h-4 bg-dark-card rounded w-5/6"></div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-900/20 border border-red-800/50 rounded-lg p-6 text-center">
            <p className="text-red-400 mb-2">⚠️ {error}</p>
            <button onClick={() => router.push('/')} className="text-primary hover:underline">
              Kembali ke Beranda
            </button>
          </div>
        )}

        {article && !loading && (
          <article className="animate-fade-in">
            {/* Header Artikel */}
            <header className="mb-8 border-b border-dark-border pb-6">
              <div className="flex items-center gap-2 mb-4">
                 <span className="badge bg-primary text-white">{article.source?.name}</span>
                 {article.categories?.[0] && (
                   <span className="text-xs text-gray-400 border border-dark-border px-2 py-1 rounded">
                     {article.categories[0]}
                   </span>
                 )}
              </div>
              
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4 leading-tight">
                {article.title}
              </h1>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  ✍️ <span className="text-gray-300 font-medium">{article.author}</span>
                </span>
                <span>•</span>
                <span>🕐 {timeAgo(article.publishedAt)}</span>
              </div>
            </header>

            {/* Gambar Utama (Jika ada dan bukan diambil dari HTML) */}
            {article.thumbnail && (
              <div className="relative w-full h-[300px] md:h-[450px] mb-8 rounded-xl overflow-hidden border border-dark-border">
                <Image
                  src={article.thumbnail}
                  alt={article.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}

            {/* Isi Konten Lengkap */}
            <div 
              className="prose prose-invert prose-lg max-w-none 
                         prose-a:text-primary hover:prose-a:text-primary-light 
                         prose-img:rounded-xl prose-img:border prose-img:border-dark-border prose-img:mx-auto
                         prose-headings:font-heading prose-headings:text-white"
              dangerouslySetInnerHTML={createMarkup(article.fullContent)}
            />

            {/* Footer Artikel */}
            <div className="mt-12 pt-6 border-t border-dark-border flex justify-between items-center">
               <p className="text-xs text-gray-500">
                 Sumber asli: <a href={article.link} target="_blank" rel="noreferrer" className="text-primary hover:underline">{article.source?.name}</a>
               </p>
            </div>
          </article>
        )}
      </main>

      <Footer />
    </div>
  )
}

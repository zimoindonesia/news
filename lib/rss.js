import Parser from 'rss-parser'
import { RSS_SOURCES } from './sources'

const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: false }],
      ['media:thumbnail', 'mediaThumbnail', { keepArray: false }],
      ['content:encoded', 'contentEncoded'],
    ],
  },
  timeout: 10000,
  headers: {
    'User-Agent': 'BacaBeritaGame/1.0 (RSS Aggregator)',
  },
})

/**
 * Ekstrak URL gambar dari konten HTML
 */
function extractImageFromContent(html) {
  if (!html) return null
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i)
  return match ? match[1] : null
}

/**
 * Bersihkan HTML dari teks
 */
function stripHtml(html) {
  if (!html) return ''
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim()
}

/**
 * Ambil semua berita dari semua sumber RSS
 */
export async function fetchAllNews({ limit = 40, sourceId = null } = {}) {
  const sources = sourceId
    ? RSS_SOURCES.filter((s) => s.id === sourceId)
    : RSS_SOURCES

  const results = await Promise.allSettled(
    sources.map(async (source) => {
      try {
        const feed = await parser.parseURL(source.url)
        return feed.items.map((item) => {
          // Cari gambar dari berbagai field yang mungkin ada
          const thumbnail =
            item.mediaContent?.$?.url ||
            item.mediaThumbnail?.$?.url ||
            extractImageFromContent(item.contentEncoded) ||
            extractImageFromContent(item.content) ||
            null

          const description = item.contentSnippet
            ? item.contentSnippet.slice(0, 300)
            : stripHtml(item.description || item.content || '').slice(0, 300)

          return {
            id: item.guid || item.link,
            title: item.title || 'Tanpa Judul',
            link: item.link,
            description,
            thumbnail,
            author: item.creator || item['dc:creator'] || source.name,
            publishedAt: item.pubDate || item.isoDate,
            categories: item.categories || [],
            source: {
              id: source.id,
              name: source.name,
              color: source.color,
              lang: source.lang,
            },
          }
        })
      } catch (err) {
        console.error(`[RSS] Gagal fetch dari ${source.name}:`, err.message)
        return []
      }
    })
  )

  // Gabungkan semua artikel dari semua sumber
  const allArticles = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value)

  // Urutkan dari yang terbaru
  allArticles.sort((a, b) => {
    const dateA = new Date(a.publishedAt || 0)
    const dateB = new Date(b.publishedAt || 0)
    return dateB - dateA
  })

  return allArticles.slice(0, limit)
}

/**
 * Filter artikel berdasarkan kategori
 */
export function filterByCategory(articles, categoryId) {
  if (!categoryId || categoryId === 'all') return articles

  const categoryKeywords = {
    berita: ['berita', 'news', 'industry news'],
    review: ['review'],
    guide: ['guide', 'tips', 'cara'],
    feature: ['feature', 'opini', 'editorial'],
    hardware: ['hardware', 'gaming hardware', 'peripheral'],
  }

  const keywords = categoryKeywords[categoryId] || []

  return articles.filter((article) =>
    article.categories.some((cat) =>
      keywords.some((kw) => cat.toLowerCase().includes(kw.toLowerCase()))
    )
  )
}

/**
 * Filter artikel berdasarkan pencarian
 */
export function searchArticles(articles, query) {
  if (!query?.trim()) return articles
  const q = query.toLowerCase()
  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(q) ||
      article.description.toLowerCase().includes(q)
  )
}

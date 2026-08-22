import Link from 'next/link'
import Image from 'next/image'
import { formatDistanceToNow } from 'date-fns'
import { id } from 'date-fns/locale'

const SOURCE_COLORS = {
  gamebrott: 'bg-primary',
  jagatplay: 'bg-accent-orange',
  kotaku: 'bg-accent-yellow text-dark',
}

function timeAgo(dateStr) {
  try {
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return ''
    return formatDistanceToNow(date, { addSuffix: true, locale: id })
  } catch {
    return ''
  }
}

function FallbackIcon({ sourceId }) {
  const icons = { gamebrott: '🎮', jagatplay: '🕹️', kotaku: '🎯' }
  return (
    <div className="w-full h-full flex items-center justify-center bg-dark-hover text-4xl">
      {icons[sourceId] || '📰'}
    </div>
  )
}

/**
 * Card artikel BESAR (hero) — tampil di posisi utama
 */
export function NewsCardHero({ article }) {
  if (!article) return null
  const sourceBadge = SOURCE_COLORS[article.source.id] || 'bg-dark-border'

  return (
    <Link
      href={`/baca?url=${encodeURIComponent(article.link)}`}
      className="group relative block rounded-xl overflow-hidden border border-dark-border card-hover bg-dark-card h-[420px] md:h-[480px]"
    >
      {/* Gambar background */}
      <div className="absolute inset-0">
        {article.thumbnail ? (
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 60vw"
            unoptimized
          />
        ) : (
          <FallbackIcon sourceId={article.source.id} />
        )}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* Konten */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className={`badge ${sourceBadge} text-white`}>{article.source.name}</span>
          {article.categories[0] && (
            <span className="badge bg-dark-border/80 text-gray-300">{article.categories[0]}</span>
          )}
        </div>
        <h2 className="font-heading font-bold text-xl md:text-2xl text-white leading-tight mb-2 text-shadow group-hover:text-primary-light transition-colors">
          {article.title}
        </h2>
        <p className="text-gray-300 text-sm line-clamp-2 mb-3 leading-relaxed">
          {article.description}
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>✍️ {article.author}</span>
          <span>·</span>
          <span>🕐 {timeAgo(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  )
}

/**
 * Card artikel standar — digunakan di grid
 */
export function NewsCard({ article, compact = false }) {
  if (!article) return null
  const sourceBadge = SOURCE_COLORS[article.source.id] || 'bg-dark-border'

  if (compact) {
    // Versi kompak untuk sidebar / list samping
    return (
      <Link
        href={`/baca?url=${encodeURIComponent(article.link)}`}
        className="group flex gap-3 p-3 rounded-lg border border-dark-border card-hover bg-dark-card"
      >
        <div className="relative w-20 h-16 flex-shrink-0 rounded overflow-hidden bg-dark-hover">
          {article.thumbnail ? (
            <Image
              src={article.thumbnail}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="80px"
              unoptimized
            />
          ) : (
            <FallbackIcon sourceId={article.source.id} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <span className={`badge ${sourceBadge} text-white mb-1`}>{article.source.name}</span>
          <h4 className="text-sm font-semibold text-gray-100 group-hover:text-primary-light line-clamp-2 leading-snug mt-1 transition-colors">
            {article.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">{timeAgo(article.publishedAt)}</p>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/baca?url=${encodeURIComponent(article.link)}`}
      className="group flex flex-col rounded-xl overflow-hidden border border-dark-border card-hover bg-dark-card"
    >
      {/* Thumbnail */}
      <div className="relative h-44 bg-dark-hover overflow-hidden">
        {article.thumbnail ? (
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <FallbackIcon sourceId={article.source.id} />
        )}
        {/* Source badge di atas gambar */}
        <div className="absolute top-2 left-2">
          <span className={`badge ${sourceBadge} text-white shadow-lg`}>{article.source.name}</span>
        </div>
      </div>

      {/* Konten */}
      <div className="flex flex-col flex-1 p-4">
        {article.categories[0] && (
          <span className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">
            {article.categories[0]}
          </span>
        )}
        <h3 className="font-heading font-bold text-base text-white group-hover:text-primary-light line-clamp-2 leading-snug mb-2 transition-colors flex-1">
          {article.title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed mb-3">
          {article.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-dark-border/50">
          <span className="truncate">✍️ {article.author}</span>
          <span className="flex-shrink-0 ml-2">{timeAgo(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  )
}

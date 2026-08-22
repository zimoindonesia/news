import { fetchAllNews } from '@/lib/rss'
import { NextResponse } from 'next/server'

export const revalidate = 3600 // Cache 1 jam

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const source = searchParams.get('source') || null
  const limit = parseInt(searchParams.get('limit') || '60')

  try {
    const articles = await fetchAllNews({ limit, sourceId: source })
    return NextResponse.json({ articles, total: articles.length, updatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('[API] Error fetching news:', error)
    return NextResponse.json({ error: 'Gagal mengambil berita' }, { status: 500 })
  }
}

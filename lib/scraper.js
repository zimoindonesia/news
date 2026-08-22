import { fetchAllNews } from '@/lib/rss'
import * as cheerio from 'cheerio'

// Fungsi untuk scraping konten lengkap dari URL
async function scrapeFullContent(url, sourceId) {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const html = await response.text();
    const $ = cheerio.load(html);
    
    let contentHtml = '';

    // Logika scraping disesuaikan dengan struktur masing-masing sumber
    if (sourceId === 'gamebrott') {
      // Mengambil isi konten artikel Gamebrott (biasanya dalam div class entry-content)
      const contentEl = $('.entry-content');
      
      // Hapus elemen yang tidak perlu (iklan, share button, baca juga, dll)
      contentEl.find('script, style, iframe, .code-block, .sharedaddy, .yarpp-related, .baca-juga').remove();
      
      contentHtml = contentEl.html() || 'Konten tidak dapat dimuat.';
    } 
    else if (sourceId === 'jagatplay') {
      const contentEl = $('.post-content');
      contentEl.find('script, style, iframe, .share-buttons, .related-posts').remove();
      contentHtml = contentEl.html() || 'Konten tidak dapat dimuat.';
    }
    else if (sourceId === 'kotaku') {
      const contentEl = $('.js_post-content');
      contentEl.find('script, style, aside, .ad-container, .related-posts').remove();
      contentHtml = contentEl.html() || 'Konten tidak dapat dimuat.';
    } else {
      // Fallback umum jika sumber tidak spesifik, coba cari elemen standar
      const contentEl = $('article, .post-content, .entry-content, main').first();
      contentEl.find('script, style, iframe, aside').remove();
      contentHtml = contentEl.html() || 'Gagal mengekstrak konten penuh.';
    }

    return contentHtml;

  } catch (error) {
    console.error(`Gagal melakukan scrape pada ${url}:`, error);
    return null;
  }
}

export async function getArticleByUrl(url) {
    // 1. Ambil semua berita dari RSS (atau bisa modif untuk fetch RSS tertentu saja berdasarkan domain)
    // Untuk efisiensi, kita ambil list RSS untuk mencari metadata (judul, thumbnail, author)
    const articles = await fetchAllNews({ limit: 100 }); 
    const articleMeta = articles.find(a => a.link === url);

    if (!articleMeta) {
        return null; // Artikel tidak ditemukan di RSS list kita saat ini
    }

    // 2. Scrape full content
    const fullContent = await scrapeFullContent(url, articleMeta.source.id);

    return {
        ...articleMeta,
        fullContent: fullContent || '<p>Mohon maaf, artikel lengkap tidak dapat dimuat saat ini. Silakan kunjungi sumber aslinya.</p>'
    };
}

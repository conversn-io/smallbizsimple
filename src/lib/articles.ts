// SmallBizSimple content hub — reads published articles from the publishare
// CMS (Supabase `vpysqshhafthuxvokwqj`, table `articles`, site_id
// 'smallbizsimple'). WO-1485.
//
// Uses the CMS anon key (public by design; same key the sitemap/IndexNow
// drop-ins already ship) and plain REST so the fetch participates in Next's
// data cache / ISR. RLS on `articles` permits anon SELECT of published rows.

const CMS_URL = 'https://vpysqshhafthuxvokwqj.supabase.co'
const CMS_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZweXNxc2hoYWZ0aHV4dm9rd3FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAzNTY3ODcsImV4cCI6MjA2NTkzMjc4N30.fza16gc2qHpGzzMFa1H3O6W-YIsVTsCLH9uYy9pR31I'

export const SITE_ID = 'smallbizsimple'
export const SITE_ORIGIN = 'https://www.smallbizsimple.org'
const REVALIDATE_SECONDS = 600

export interface ArticleSummary {
  id: string
  slug: string
  title: string
  excerpt: string | null
  category: string | null
  featured_image_url: string | null
  featured_image_alt: string | null
  published_at: string | null
  updated_at: string
}

export interface Article extends ArticleSummary {
  html_body: string | null
  content: string | null
  meta_title: string | null
  meta_description: string | null
  canonical_url: string | null
  og_image: string | null
  tags: string[] | null
  schema_markup: Record<string, unknown> | null
  created_at: string
}

const SUMMARY_COLS =
  'id,slug,title,excerpt,category,featured_image_url,featured_image_alt,published_at,updated_at'
const FULL_COLS = `${SUMMARY_COLS},html_body,content,meta_title,meta_description,canonical_url,og_image,tags,schema_markup,created_at`

async function cmsGet<T>(query: string): Promise<T[]> {
  const res = await fetch(`${CMS_URL}/rest/v1/articles?${query}`, {
    headers: { apikey: CMS_ANON_KEY, Authorization: `Bearer ${CMS_ANON_KEY}` },
    next: { revalidate: REVALIDATE_SECONDS, tags: ['articles'] },
  })
  if (!res.ok) {
    throw new Error(`CMS fetch failed: ${res.status} ${await res.text()}`)
  }
  return res.json()
}

const base = `site_id=eq.${SITE_ID}&status=eq.published`

export async function getPublishedArticles(limit = 500): Promise<ArticleSummary[]> {
  return cmsGet<ArticleSummary>(
    `select=${SUMMARY_COLS}&${base}&order=published_at.desc.nullslast&limit=${limit}`,
  )
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!/^[a-z0-9-]{1,200}$/i.test(slug)) return null
  const rows = await cmsGet<Article>(
    `select=${FULL_COLS}&${base}&slug=eq.${encodeURIComponent(slug)}&limit=1`,
  )
  return rows[0] ?? null
}

export async function getRelatedArticles(
  article: Pick<Article, 'id' | 'category'>,
  limit = 3,
): Promise<ArticleSummary[]> {
  const all = await getPublishedArticles()
  const others = all.filter((a) => a.id !== article.id)
  const same = others.filter((a) => a.category && a.category === article.category)
  const rest = others.filter((a) => !same.includes(a))
  return [...same, ...rest].slice(0, limit)
}

/** Canonical URL for an article: the CMS canonical (normalised to www), else /articles/<slug>. */
export function canonicalFor(article: Pick<Article, 'slug' | 'canonical_url'>): string {
  const fallback = `${SITE_ORIGIN}/articles/${article.slug}`
  if (!article.canonical_url) return fallback
  try {
    const u = new URL(article.canonical_url)
    if (u.hostname.replace(/^www\./, '') !== 'smallbizsimple.org') return fallback
    return `${SITE_ORIGIN}${u.pathname}`
  } catch {
    return fallback
  }
}

export function formatDate(iso: string | null): string | null {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

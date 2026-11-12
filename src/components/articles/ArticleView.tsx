import Link from 'next/link'
import type { Metadata } from 'next'
import {
  type Article,
  type ArticleSummary,
  SITE_ORIGIN,
  canonicalFor,
  formatDate,
} from '@/lib/articles'

// Shared renderer for /articles/[slug] and the root-level /[slug] route.
// The CMS stores canonicals at both paths (39 root, 16 /articles/), so both
// routes render the same view and point rel=canonical at the CMS canonical.

function jsonLd(data: unknown) {
  // Escape `<` so CMS content can never close the script tag.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function articleMetadata(article: Article): Metadata {
  const url = canonicalFor(article)
  const description =
    article.meta_description || article.excerpt || 'Practical guidance for small business owners.'
  const image = article.og_image || article.featured_image_url
  return {
    // Layout template appends " | SmallBizSimple".
    title: { absolute: article.meta_title || `${article.title} | SmallBizSimple` },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description,
      siteName: 'SmallBizSimple',
      images: image ? [image] : [],
      publishedTime: article.published_at ?? article.created_at,
      modifiedTime: article.updated_at,
      section: article.category ?? undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description,
      images: image ? [image] : [],
    },
  }
}

export default function ArticleView({
  article,
  related,
}: {
  article: Article
  related: ArticleSummary[]
}) {
  const url = canonicalFor(article)
  const published = formatDate(article.published_at ?? article.created_at)
  const updated = formatDate(article.updated_at)

  const fallbackSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.meta_description || article.excerpt,
    image: article.featured_image_url ? [article.featured_image_url] : [],
    datePublished: article.published_at ?? article.created_at,
    dateModified: article.updated_at,
    author: { '@type': 'Organization', name: 'SmallBizSimple' },
    publisher: { '@type': 'Organization', name: 'SmallBizSimple', url: SITE_ORIGIN },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_ORIGIN}/articles` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url },
    ],
  }
  const schema = article.schema_markup
    ? { '@context': 'https://schema.org', ...article.schema_markup }
    : fallbackSchema

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#FF8C42]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/articles" className="hover:text-[#FF8C42]">Articles</Link>
        </nav>

        {article.category && (
          <p className="text-sm font-semibold uppercase tracking-wide text-[#FF8C42] mb-3">
            {article.category}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1F36] leading-tight mb-4">
          {article.title}
        </h1>
        {article.excerpt && <p className="text-lg text-gray-600 mb-4">{article.excerpt}</p>}
        <p className="text-sm text-gray-500 mb-8">
          {published && <>Published {published}</>}
          {updated && updated !== published && <> · Updated {updated}</>}
        </p>

        {article.featured_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.featured_image_url}
            alt={article.featured_image_alt || article.title}
            className="w-full rounded-xl mb-10 aspect-[16/9] object-cover"
            fetchPriority="high"
          />
        )}

        {article.html_body ? (
          // html_body carries its own <style> + `prose` wrapper from publishare.
          <div className="article-body" dangerouslySetInnerHTML={{ __html: article.html_body }} />
        ) : (
          <div className="prose prose-lg max-w-none whitespace-pre-line">{article.content}</div>
        )}

        <aside className="mt-12 rounded-xl bg-[#1A1F36] text-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold mb-2">See what funding your business qualifies for</h2>
          <p className="text-gray-300 mb-5">
            Answer a few quick questions and get matched options — no impact to your credit.
          </p>
          <Link
            href="/quiz/business-funding"
            className="inline-block bg-[#FF8C42] hover:bg-[#E67A3A] text-white font-semibold px-6 py-3 rounded-md"
          >
            Check Your Funding Options
          </Link>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
            <h2 className="text-2xl font-bold text-[#1A1F36] mb-6">Keep reading</h2>
            <ArticleGrid articles={related} />
          </div>
        </section>
      )}
    </div>
  )
}

export function ArticleGrid({ articles }: { articles: ArticleSummary[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <li key={a.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow overflow-hidden flex flex-col">
          {a.featured_image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={a.featured_image_url}
              alt={a.featured_image_alt || a.title}
              loading="lazy"
              className="w-full aspect-[16/9] object-cover"
            />
          )}
          <div className="p-5 flex flex-col flex-1">
            {a.category && (
              <p className="text-xs font-semibold uppercase tracking-wide text-[#FF8C42] mb-2">{a.category}</p>
            )}
            <h3 className="text-lg font-semibold text-[#1A1F36] mb-2">
              <Link href={`/articles/${a.slug}`} className="hover:text-[#FF8C42]">{a.title}</Link>
            </h3>
            {a.excerpt && <p className="text-sm text-gray-600 line-clamp-3">{a.excerpt}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

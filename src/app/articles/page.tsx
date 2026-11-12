import type { Metadata } from 'next'
import { ArticleGrid } from '@/components/articles/ArticleView'
import { SITE_ORIGIN, getPublishedArticles } from '@/lib/articles'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'Small Business Guides & Articles',
  description:
    'Plain-English guides for small business owners: funding, LLC setup, taxes, payroll, software, and growth — reviewed and updated for 2026.',
  alternates: { canonical: `${SITE_ORIGIN}/articles` },
}

export default async function ArticlesHub() {
  const articles = await getPublishedArticles()

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'SmallBizSimple Articles',
    url: `${SITE_ORIGIN}/articles`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: articles.map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_ORIGIN}/articles/${a.slug}`,
        name: a.title,
      })),
    },
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, '\\u003c') }}
      />
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1F36] mb-3">
            Small Business Guides &amp; Articles
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Straight answers on funding, setup, taxes, and the tools that actually save you time.
          </p>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {articles.length > 0 ? (
          <ArticleGrid articles={articles} />
        ) : (
          <p className="text-gray-600">New articles are on the way.</p>
        )}
      </div>
    </div>
  )
}

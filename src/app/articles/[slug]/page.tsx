import { notFound } from 'next/navigation'
import ArticleView, { articleMetadata } from '@/components/articles/ArticleView'
import { getArticleBySlug, getPublishedArticles, getRelatedArticles } from '@/lib/articles'

export const revalidate = 600
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const articles = await getPublishedArticles().catch(() => [])
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  return article ? articleMetadata(article) : { title: 'Article not found' }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()
  const related = await getRelatedArticles(article)
  return <ArticleView article={article} related={related} />
}

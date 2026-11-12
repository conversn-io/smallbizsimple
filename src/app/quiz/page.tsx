import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Get Started',
  description: 'Find out what your business is worth or which funding options you qualify for — free, in about two minutes.',
  alternates: { canonical: 'https://www.smallbizsimple.org/quiz' },
}

const QUIZZES = [
  {
    href: '/quiz/business-funding',
    title: 'See what funding you qualify for',
    body: 'Answer a few questions about your business and get matched with loan and credit options that fit.',
    cta: 'Check Your Funding Options',
  },
  {
    href: '/quiz/business-valuation',
    title: 'Find out what your business is worth',
    body: 'Get your Exit Readiness Score and an estimated valuation range based on your industry and numbers.',
    cta: 'Get Your Valuation',
  },
]

export default function QuizChooser() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1F36] mb-3">Where do you want to start?</h1>
        <p className="text-lg text-gray-600 mb-10">Both take about two minutes and are free.</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {QUIZZES.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-[#FF8C42] transition"
            >
              <h2 className="text-xl font-semibold text-[#1A1F36] mb-2">{q.title}</h2>
              <p className="text-gray-600 mb-5">{q.body}</p>
              <span className="inline-block bg-[#FF8C42] text-white font-semibold px-5 py-2.5 rounded-md">{q.cta}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}

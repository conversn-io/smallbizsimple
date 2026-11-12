import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the SmallBizSimple team.',
  alternates: { canonical: 'https://www.smallbizsimple.org/contact' },
}

const CONTACT_EMAIL = 'support@smallbizsimple.org'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold text-[#1A1F36]">Contact Us</h1>
          <p className="text-gray-700">
            Questions about an article, a quiz result, or how we handle your information? We read every message.
          </p>
        </header>

        <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-2">
          <h2 className="text-xl font-semibold text-[#1A1F36]">Email</h2>
          <p className="text-gray-700">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#FF8C42] font-medium hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-sm text-gray-500">We typically reply within one to two business days.</p>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-2">
          <h2 className="text-xl font-semibold text-[#1A1F36]">Privacy and opt-out requests</h2>
          <p className="text-gray-700">
            To access, correct, or delete your information, or to stop sharing it with business service providers, email us
            with the subject line &quot;Privacy Request.&quot; To stop text messages, reply STOP to any message. See our{' '}
            <Link href="/privacy-policy" className="text-[#FF8C42] hover:underline">Privacy Policy</Link> for details.
          </p>
        </section>
      </div>
    </main>
  )
}

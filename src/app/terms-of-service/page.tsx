import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'SmallBizSimple Terms of Use agreement, including arbitration and role disclosures.',
}

const LAST_UPDATED = 'November 12, 2026'
const GOVERNING_STATE = 'California'
const CONTACT_EMAIL = 'support@smallbizsimple.org'

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-10">
        <header className="space-y-3">
          <p className="text-sm text-gray-600">Last Updated: {LAST_UPDATED}</p>
          <h1 className="text-3xl font-bold text-[#1A1F36]">SmallBizSimple Terms of Use Agreement</h1>
          <p className="text-gray-700">
            Please read this agreement carefully. It includes a binding arbitration agreement, a waiver of jury trial, and a
            waiver of participation in class, collective, or representative actions.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">1. Acceptance of This Agreement</h2>
          <p className="text-gray-700">
            These Terms of Use (&quot;Agreement&quot;) govern your access to and use of websites, applications, tools, forms, and related
            services operated by SmallBizSimple (&quot;SmallBizSimple,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) (collectively, the &quot;Platform&quot;).
          </p>
          <p className="text-gray-700">
            By accessing, browsing, or using the Platform, you acknowledge that you have read, understand, and agree to be bound
            by this Agreement, our Privacy Policy, and our Electronic Consent Agreement (each incorporated by reference). If you
            do not agree, you must not access or use the Platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">2. Eligibility and Geographic Scope</h2>
          <p className="text-gray-700">
            The Platform is intended for individuals who are at least 18 years of age and who access the Platform from within the
            United States. By using the Platform, you represent and warrant that you meet these requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">3. Definitions</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>&quot;You&quot; or &quot;Your&quot; means the individual accessing or using the Platform.</li>
            <li>&quot;Platform&quot; means the SmallBizSimple websites, applications, forms, tools, and related services.</li>
            <li>
              &quot;Network Partners&quot; means independent third-party business service professionals (business lenders, funding
              marketplaces, brokers, advisors, etc.) that may offer business financing products or services and that may receive
              inquiries or information through the Platform.
            </li>
            <li>
              &quot;Inquiry Form&quot; means any form, questionnaire, quiz, or submission through which you request information, quotes, or
              potential connections related to business loans, lines of credit, business valuation, or related products or services.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">4. Role of SmallBizSimple</h2>
          <p className="text-gray-700">
            SmallBizSimple is not a lender, broker, business valuation firm, or agent of any business owner or financial service
            professional. SmallBizSimple does not provide financial services directly, make lending decisions, set rates or terms,
            or guarantee the quality, availability, or outcome of services provided by Network Partners.
          </p>
          <p className="text-gray-700">
            The Platform provides technology, educational content, and marketplace tools that allow users to explore options and
            be connected with independent Network Partners that may offer products or services of interest. All decisions
            regarding offers, pricing, terms, and availability are made solely by Network Partners.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">5. Nature of Inquiries</h2>
          <p className="text-gray-700">
            Submitting an Inquiry Form is not a contract for services, does not guarantee that you will receive an
            offer or connection with a Network Partner, and does not obligate you to proceed with any Network Partner. Any quote,
            estimate, or service determination is conditional and subject to additional verification, documentation, and criteria
            established by the Network Partner.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">6. Authorization to Obtain Information and Conduct Research</h2>
          <p className="text-gray-700">
            By submitting an Inquiry Form, you expressly authorize SmallBizSimple and its Network Partners to verify and supplement
            information you provide; and conduct research to evaluate eligibility, facilitate matching, and provide relevant
            information or recommendations. These activities may be conducted to respond to your inquiry, facilitate potential
            connections, provide information about products or services, for internal analytics, quality assurance, and fraud
            prevention.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">7. Information Sharing</h2>
          <p className="text-gray-700">
            You authorize SmallBizSimple to share your information with Network Partners and their service providers. Network Partners
            may further share information as necessary to evaluate your inquiry, provide products or services, comply with legal
            obligations, or maintain records. SmallBizSimple may also receive information from Network Partners regarding the status or
            outcome of inquiries for operational, compliance, analytics, and quality assurance purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">8. Electronic Communications</h2>
          <p className="text-gray-700">
            By using the Platform, you consent to receive communications electronically in accordance with the Electronic Consent
            Agreement, which governs notices, disclosures, documents, eligibility information, and other communications and is
            incorporated by reference.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">9. No Professional Advice</h2>
          <p className="text-gray-700">
            All content and information provided through the Platform is for informational and educational purposes only. Nothing
            on the Platform constitutes legal, financial, tax, or investment advice. You are solely responsible for evaluating any
            information obtained through the Platform and for decisions you make based on that information. You should consult
            qualified professionals before making any financial decisions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">10. Compensation Disclosure</h2>
          <p className="text-gray-700">
            SmallBizSimple may receive compensation from Network Partners in connection with inquiries. Compensation may
            influence which Network Partners appear or are matched, and SmallBizSimple does not represent that all available products,
            services, or providers in the marketplace are included.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">11. User Responsibilities</h2>
          <p className="text-gray-700">
            You represent that all information you provide is true, accurate, current, and complete. You agree not to misuse the
            Platform, interfere with its operation, or use it for unlawful purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">12. Intellectual Property</h2>
          <p className="text-gray-700">
            All content, design, text, graphics, logos, software, and other materials on the Platform are owned by or licensed to
            SmallBizSimple and are protected by intellectual property laws. You may not copy, reproduce, distribute, modify, scrape, or
            exploit the Platform or its content without prior written permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">13. Disclaimers</h2>
          <p className="text-gray-700">
            THE PLATFORM AND ALL CONTENT ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE,&quot; WITHOUT WARRANTIES OF ANY KIND, WHETHER
            EXPRESS, IMPLIED, OR STATUTORY. SMALLBIZSIMPLE DISCLAIMS ALL WARRANTIES, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS
            FOR A PARTICULAR PURPOSE, ACCURACY, AVAILABILITY, AND NON-INFRINGEMENT. SMALLBIZSIMPLE DOES NOT GUARANTEE ANY RESULT,
            OFFER, APPROVAL, OR OUTCOME.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">14. Limitation of Liability</h2>
          <p className="text-gray-700">
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, SMALLBIZSIMPLE SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL,
            SPECIAL, OR PUNITIVE DAMAGES. SMALLBIZSIMPLE&apos;S TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF OR RELATING TO THE PLATFORM
            SHALL NOT EXCEED ONE HUNDRED U.S. DOLLARS ($100.00). Some jurisdictions do not allow certain limitations, so some
            provisions may not apply to you.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">15. Indemnification</h2>
          <p className="text-gray-700">
            You agree to indemnify and hold harmless SmallBizSimple, its officers, directors, employees, and affiliates from any
            claims, losses, liabilities, damages, and expenses arising out of your use of the Platform, violation of this
            Agreement, or violation of applicable law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">16. Dispute Resolution and Arbitration</h2>
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>a. Mandatory Arbitration.</strong> Any dispute arising out of or relating to this Agreement or the Platform
              shall be resolved through binding individual arbitration, except where prohibited by law.
            </p>
            <p>
              <strong>b. Class Action and Jury Trial Waiver.</strong> You waive the right to participate in any class, collective,
              or representative action and waive the right to a jury trial to the fullest extent permitted by law.
            </p>
            <p>
              <strong>c. Third-Party Beneficiaries.</strong> Network Partners that contact you in connection with your use of the
              Platform are intended third-party beneficiaries of this Dispute Resolution section and may enforce it.
            </p>
            <p>
              <strong>d. Governing Arbitration Law.</strong> The Federal Arbitration Act governs this arbitration agreement.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">17. Governing Law</h2>
          <p className="text-gray-700">
            Except as governed by the Federal Arbitration Act, this Agreement is governed by the laws of the State of{' '}
            {GOVERNING_STATE}, without regard to conflict-of-law principles.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">18. Modifications</h2>
          <p className="text-gray-700">
            SmallBizSimple may modify this Agreement at any time. Continued use of the Platform after changes are posted constitutes
            acceptance of the modified Agreement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">19. Entire Agreement and Severability</h2>
          <p className="text-gray-700">
            This Agreement constitutes the entire agreement between you and SmallBizSimple regarding the Platform. If any provision is
            found unenforceable, the remaining provisions shall remain in full force and effect.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1A1F36]">20. Contact Information</h2>
          <p className="text-gray-700">
            For questions regarding this Agreement, please contact:
          </p>
          <div className="text-gray-700 space-y-1">
            <p>SmallBizSimple</p>
            <p>{CONTACT_EMAIL}</p>
          </div>
        </section>
      </div>
    </main>
  )
}

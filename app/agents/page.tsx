import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { CTABanner } from "@/components/CTABanner"
import { GoldDivider } from "@/components/GoldDivider"
import { ScrollToTop } from "@/components/ScrollToTop"
import { Skyline } from "@/components/Skyline"
import { AREA_SERVED } from "@/lib/areas"
import { agentFAQs } from "@/lib/faqs"

/**
 * For letting and estate agents who refer landlords. It has its own page so that landlords
 * reading the homepage are not reading copy written for their agent. Landlords can still land
 * here, so never describe a landlord or their property as a problem.
 */

const SITE = "https://www.alalihomes.com"
const url = `${SITE}/agents`
const title = "Letting Agent Referral Fees | Guaranteed Rent | Alali Homes"
const description =
  "Letting and estate agents: refer a landlord who wants guaranteed rent and earn a referral fee for every property we take on, agreed in writing."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Alali Homes",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Agent referrals with Alali Homes" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

const points = [
  {
    title: "Earn a referral fee",
    text: "You earn a fee for every property we take on. The fee and terms are agreed with you in writing first.",
  },
  {
    title: "Another option for your landlords",
    text: "Some landlords want a predictable rent without the day-to-day work. We can make them a written guaranteed rent offer.",
  },
  {
    title: "We do not compete with you",
    text: "We lease properties ourselves. We do not list on portals or compete for management instructions.",
  },
  {
    title: "Everything in writing",
    text: "Your landlord sees the rent, the term and what we cover in writing before they sign anything.",
  },
]

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    { "@type": "ListItem", position: 2, name: "Agents", item: url },
  ],
}

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}#service`,
  name: "Agent referrals for guaranteed rent",
  serviceType: "Landlord referrals",
  description,
  url,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: AREA_SERVED,
  audience: { "@type": "BusinessAudience", audienceType: "Letting agents and estate agents" },
}

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: agentFAQs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
}

export default function Agents() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <Navbar />
      <main>
        <section className="light-glow relative overflow-hidden px-4 pt-36 pb-20 sm:px-6 lg:pt-44 lg:pb-24">
          <Skyline className="opacity-80" />
          <div className="relative z-10 mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="font-body text-xs text-grey-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-gold-dark">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-charcoal">Agents</li>
              </ol>
            </nav>
            <span className="eyebrow mt-8">For Letting and Estate Agents</span>
            <h1 className="display mt-6 max-w-4xl text-[2.2rem] sm:text-[3.1rem] md:text-[3.9rem]">
              Refer a landlord. <strong className="gold-text">Earn a fee.</strong>
            </h1>
            <p className="mt-6 max-w-2xl font-body text-[1.02rem] font-light leading-[1.85] text-grey-600">
              Do you have a landlord who wants guaranteed rent and no management? Introduce them to us, and we will
              assess the property and make a written rent offer where it is a good fit.
            </p>
            <div className="mt-10">
              <a href="#contact-form" className="btn btn-gold btn-arrow">Refer a Property</a>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="display text-center text-[1.8rem] sm:text-[2.3rem] md:text-[2.7rem]">
              What referring <strong className="gold-text">means for you</strong>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {points.map((p) => (
                <div key={p.title} className="card p-7">
                  <h3 className="font-display text-lg font-semibold text-charcoal">{p.title}</h3>
                  <p className="mt-3 font-body text-[0.92rem] leading-[1.8] text-grey-600">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        <section id="faq" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="display text-center text-[1.8rem] sm:text-[2.3rem]">
              Agents: <strong className="gold-text">common questions</strong>
            </h2>
            <dl className="mt-10 divide-y divide-gold/15">
              {agentFAQs.map((f) => (
                <div key={f.question} className="py-6">
                  <dt className="font-display text-base font-semibold text-charcoal">{f.question}</dt>
                  <dd className="mt-2 font-body text-[0.95rem] leading-[1.8] text-grey-600">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <GoldDivider />
        <CTABanner audience="agent" />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

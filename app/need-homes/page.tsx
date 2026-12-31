import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { GoldDivider } from "@/components/GoldDivider"
import { OccupancyForm } from "@/components/OccupancyForm"
import { ScrollToTop } from "@/components/ScrollToTop"
import { Skyline } from "@/components/Skyline"
import { AREA_SERVED, REGIONS } from "@/lib/areas"
import {
  HOME_TYPES,
  NEED_HOMES as page,
  NEED_HOMES_FAQS,
  STEPS,
  WHO_WE_WORK_WITH,
  WHY_DIRECT,
  WHY_DIRECT_INTRO,
} from "@/lib/need-homes"

const SITE = "https://www.alalihomes.com"
const url = `${SITE}/${page.slug}`
const ogImage = { url: "/og-need-homes.png", width: 1200, height: 630, alt: "Need homes for your people? Alali Homes" }

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [
    "company lets for organisations",
    "contractor accommodation",
    "staff accommodation",
    "worker accommodation",
    "corporate housing",
    "contractor housing",
    "staff housing",
    "homes for project teams",
    "homes for councils",
    "homes for housing associations",
    "homes for charities",
    "lease homes for staff",
    "Alali Homes",
  ],
  alternates: { canonical: url },
  openGraph: {
    title: page.title,
    description: page.description,
    url,
    siteName: "Alali Homes",
    type: "website",
    locale: "en_GB",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [ogImage.url] },
}

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    { "@type": "ListItem", position: 2, name: page.eyebrow, item: url },
  ],
}

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}#service`,
  name: "Company Lets for Organisations",
  alternateName: ["Contractor Accommodation", "Staff Accommodation", "Worker Accommodation", "Corporate Housing", "Homes for Organisations"],
  serviceType: "Company lets and contractor accommodation",
  description: WHY_DIRECT_INTRO,
  url,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: AREA_SERVED,
  audience: WHO_WE_WORK_WITH.map((w) => ({ "@type": "BusinessAudience", audienceType: w.title })),
  availableChannel: { "@type": "ServiceChannel", name: "Occupancy enquiry form", serviceUrl: `${url}#contact-form` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Homes organisations can ask for",
    itemListElement: HOME_TYPES.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
}

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: NEED_HOMES_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

const h2 = "display text-[1.8rem] sm:text-[2.3rem] md:text-[2.7rem]"

export default function NeedHomes() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <Navbar />
      <main>
        {/* Hero */}
        <section className="light-glow relative overflow-hidden px-4 pt-36 pb-20 sm:px-6 lg:pt-44 lg:pb-24">
          <Skyline className="opacity-80" />
          <div className="relative z-10 mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="font-body text-xs text-grey-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-gold-dark">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-charcoal">{page.eyebrow}</li>
              </ol>
            </nav>
            <span className="eyebrow mt-8">{page.eyebrow}</span>
            <h1 className="display mt-6 max-w-4xl text-[2.2rem] sm:text-[3.1rem] md:text-[3.9rem]">
              Need homes for <strong className="gold-text inline-block">your people?</strong>
            </h1>
            <p className="mt-6 max-w-2xl font-body text-[1.02rem] font-light leading-[1.85] text-grey-600">{page.strap}</p>
            <div className="mt-10">
              <a href="#contact-form" className="btn btn-gold btn-arrow">{page.cta}</a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 font-body text-[0.85rem] text-grey-600">
              {page.terms.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Who we work with */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={`${h2} text-center`}>
              Who we <strong className="gold-text">work with</strong>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHO_WE_WORK_WITH.map((w) => (
                <div key={w.title} className="card p-7">
                  <h3 className="font-display text-lg font-semibold text-charcoal">{w.title}</h3>
                  <p className="mt-3 font-body text-[0.92rem] leading-[1.8] text-grey-600">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Why contact us directly */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className={h2}>
                Why contact us <strong className="gold-text">directly</strong>
              </h2>
              <p className="mt-6 font-body text-[0.98rem] leading-[1.85] text-grey-600">{WHY_DIRECT_INTRO}</p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_DIRECT.map((w) => (
                <div key={w.title} className="card p-7">
                  <h3 className="font-display text-lg font-semibold text-charcoal">{w.title}</h3>
                  <p className="mt-3 font-body text-[0.92rem] leading-[1.8] text-grey-600">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="process" className="bg-cream px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={`${h2} text-center`}>
              How it <strong className="gold-text">works</strong>
            </h2>
            <div className="relative mt-14">
              <div className="hairline absolute top-7 right-[16%] left-[16%] hidden lg:block" />
              <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
                {STEPS.map((s) => (
                  <li key={s.num} className="relative flex h-full flex-col">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark shadow-[0_12px_30px_-12px_rgba(198,162,78,0.8)]">
                      <span className="numeral text-[0.95rem] tracking-[0.1em] text-white">{s.num}</span>
                    </div>
                    <div className="card mt-6 flex-1 p-7 sm:p-8">
                      <h3 className="font-display text-[1.15rem] font-semibold text-charcoal">{s.title}</h3>
                      <p className="mt-3 font-body text-[0.92rem] leading-[1.8] text-grey-600">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-14 text-center">
              <a href="#contact-form" className="btn btn-gold btn-arrow">{page.cta}</a>
            </div>
          </div>
        </section>

        {/* Homes and areas */}
        <section id="areas" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={`${h2} text-center`}>
              Homes and areas <strong className="gold-text">you can ask for</strong>
            </h2>
            <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
              {HOME_TYPES.map((t) => (
                <li key={t} className="rounded-full border border-gold/25 bg-white px-4 py-1.5 font-body text-[0.85rem] text-charcoal shadow-[0_8px_20px_-16px_rgba(13,13,13,0.4)]">
                  {t}
                </li>
              ))}
            </ul>
            <dl className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {REGIONS.map((r) => (
                <div key={r.slug} className="border-l-2 border-gold/40 pl-4">
                  <dt className="font-display text-base font-semibold text-charcoal">{r.name.replace(/^the /, "")}</dt>
                  <dd className="mt-1.5 font-body text-[0.85rem] leading-relaxed text-grey-600">
                    {r.summary ?? [...r.places].sort((a, b) => a.localeCompare(b)).join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <GoldDivider />

        {/* FAQ */}
        <section id="faq" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="display text-center text-[1.8rem] sm:text-[2.3rem]">
              Common <strong className="gold-text">questions</strong>
            </h2>
            <dl className="mt-10 divide-y divide-gold/15">
              {NEED_HOMES_FAQS.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="font-display text-base font-semibold text-charcoal">{f.q}</dt>
                  <dd className="mt-2 font-body text-[0.95rem] leading-[1.8] text-grey-600">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <GoldDivider />
        <OccupancyForm />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

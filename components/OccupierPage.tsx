import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { GoldDivider } from "@/components/GoldDivider"
import { OccupancyForm } from "@/components/OccupancyForm"
import { ScrollToTop } from "@/components/ScrollToTop"
import { Skyline } from "@/components/Skyline"
import { AREA_SERVED, REGIONS } from "@/lib/areas"
import { NEED_HOMES, STEPS } from "@/lib/need-homes"
import { OCCUPIER_PAGES, TOWNS, type OccupierPageContent } from "@/lib/occupier-pages"

const SITE = "https://www.alalihomes.com"
const OG_IMAGE = { url: "/og-need-homes.png", width: 1200, height: 630, alt: "Need homes for your people? Alali Homes" }

export function occupierMetadata(page: OccupierPageContent): Metadata {
  const url = `${SITE}/${page.slug}`
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Alali Homes",
      type: "website",
      locale: "en_GB",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [OG_IMAGE.url] },
  }
}

const h2 = "display text-[1.8rem] sm:text-[2.3rem] md:text-[2.7rem]"
const textLink = "font-medium text-gold-deep underline underline-offset-4 transition-colors hover:text-gold-dark"

export function OccupierPage({ page }: { page: OccupierPageContent }) {
  const url = `${SITE}/${page.slug}`
  const others = OCCUPIER_PAGES.filter((p) => p.slug !== page.slug)

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: NEED_HOMES.name, item: `${SITE}/${NEED_HOMES.slug}` },
      { "@type": "ListItem", position: 3, name: page.name, item: url },
    ],
  }

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.name,
    alternateName: page.alternateName,
    serviceType: page.serviceType,
    description: page.intro.join(" "),
    url,
    provider: { "@id": `${SITE}/#organization` },
    areaServed: AREA_SERVED,
    audience: page.audience.map((audienceType) => ({ "@type": "BusinessAudience", audienceType })),
    availableChannel: { "@type": "ServiceChannel", name: "Occupancy enquiry form", serviceUrl: `${url}#contact-form` },
  }

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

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
                <li><Link href={`/${NEED_HOMES.slug}`} className="hover:text-gold-dark">{NEED_HOMES.name}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-charcoal">{page.name}</li>
              </ol>
            </nav>
            <h1 className="display mt-8 max-w-4xl text-[2.2rem] sm:text-[3.1rem] md:text-[3.9rem]">
              {page.h1} <strong className="gold-text">{page.h1Gold}</strong>
            </h1>
            <p className="mt-6 max-w-2xl font-body text-[1.02rem] font-light leading-[1.85] text-grey-600">{page.strap}</p>
            <div className="mt-10">
              <a href="#contact-form" className="btn btn-gold btn-arrow">{NEED_HOMES.cta}</a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 font-body text-[0.85rem] text-grey-600">
              {NEED_HOMES.terms.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="display text-[1.8rem] sm:text-[2.3rem]">{page.introHeading}</h2>
            <div className="mt-6 space-y-5 font-body text-[0.98rem] leading-[1.85] text-grey-600">
              {page.intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Who or what it suits */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={`${h2} text-center`}>
              {page.cardsHeading} <strong className="gold-text">{page.cardsGold}</strong>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.cards.map((c) => (
                <div key={c.title} className="card p-7">
                  <h3 className="font-display text-lg font-semibold text-charcoal">{c.title}</h3>
                  <p className="mt-3 font-body text-[0.92rem] leading-[1.8] text-grey-600">{c.text}</p>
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
            <ol className="mt-12 grid gap-6 lg:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.num} className="card p-7 sm:p-8">
                  <span className="numeral text-[0.95rem] tracking-[0.1em] text-gold-deep">{s.num}</span>
                  <h3 className="mt-3 font-display text-[1.15rem] font-semibold text-charcoal">{s.title}</h3>
                  <p className="mt-3 font-body text-[0.92rem] leading-[1.8] text-grey-600">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mx-auto mt-16 max-w-4xl">
              <h2 className="display text-center text-[1.8rem] sm:text-[2.3rem]">{page.checklistHeading}</h2>
              <p className="mx-auto mt-5 max-w-2xl text-center font-body text-[0.98rem] leading-[1.85] text-grey-600">{page.checklistIntro}</p>
              <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {page.checklist.map((c) => (
                  <div key={c.label} className="border-l-2 border-gold/40 pl-4">
                    <dt className="font-display text-base font-semibold text-charcoal">{c.label}</dt>
                    <dd className="mt-1 font-body text-[0.92rem] leading-relaxed text-grey-600">{c.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-12 text-center">
                <a href="#contact-form" className="btn btn-gold btn-arrow">{NEED_HOMES.cta}</a>
              </div>
            </div>
          </div>
        </section>

        {/* Areas */}
        <section id="areas" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={`${h2} text-center`}>
              Where you <strong className="gold-text">can ask for homes</strong>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-center font-body text-[0.98rem] leading-[1.85] text-grey-600">
              We work with landlords in {REGIONS.map((r) => r.name).join(", ").replace(/, ([^,]*)$/, ", and $1")}. These are some of the towns and cities you can ask about.
            </p>
            <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
              {TOWNS.map((t) => (
                <li key={t} className="rounded-full border border-gold/25 bg-white px-4 py-1.5 font-body text-[0.85rem] text-charcoal shadow-[0_8px_20px_-16px_rgba(13,13,13,0.4)]">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center font-body text-[0.9rem] text-grey-600">Not listed? Tell us where you need homes and we will let you know if we cover it.</p>
          </div>
        </section>

        <GoldDivider />

        {/* FAQ */}
        <section id="faq" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="display text-center text-[1.8rem] sm:text-[2.3rem]">
              {page.name}: <strong className="gold-text">common questions</strong>
            </h2>
            <dl className="mt-10 divide-y divide-gold/15">
              {page.faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="font-display text-base font-semibold text-charcoal">{f.q}</dt>
                  <dd className="mt-2 font-body text-[0.95rem] leading-[1.8] text-grey-600">{f.a}</dd>
                </div>
              ))}
            </dl>
            {page.policiesNote && (
              <p className="mt-6 border-l-2 border-gold pl-6 font-body text-[0.95rem] leading-[1.8] text-grey-600">
                {page.policiesNote} <Link href="/policies" className={textLink}>Read our policies</Link>.
              </p>
            )}
            <p className="mt-8 text-center font-body text-[0.92rem] text-grey-600">
              See also:{" "}
              {others.map((o) => (
                <span key={o.slug}><Link href={`/${o.slug}`} className={textLink}>{o.name}</Link> and </span>
              ))}
              <Link href={`/${NEED_HOMES.slug}`} className={textLink}>all homes for organisations</Link>.
            </p>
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

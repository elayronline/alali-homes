import type { Metadata } from "next"
import Link from "next/link"
import { ContactChoices } from "@/components/ContactChoices"
import { Footer } from "@/components/Footer"
import { Navbar } from "@/components/Navbar"
import { ScrollToTop } from "@/components/ScrollToTop"
import { AREAS, REGIONS, getChildren, type Area } from "@/lib/areas"

const SITE = "https://www.alalihomes.com"
const url = `${SITE}/areas`
const title = "Guaranteed Rent Areas in England and Wales | Alali Homes"
const description =
  "Find your region, county or town. Alali Homes offers landlords guaranteed rent and helps organisations find homes across England and in Wales."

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
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Areas covered by Alali Homes" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

const plain = (name: string) => name.replace(/^the /, "")

/** What a region covers beyond the pages listed under it, so a short list never looks like the whole coverage. */
function alsoCovers(r: Area): string | undefined {
  const children = getChildren(r.slug)
  if (children.some((c) => c.kind === "county")) return undefined // the county list says it all
  if (r.summary) return r.summary
  const rest = r.places.filter((p) => !children.some((c) => c.name === p)).sort((a, b) => a.localeCompare(b))
  return rest.length ? `${children.length ? "Also " : ""}${rest.join(", ")}` : undefined
}

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    { "@type": "ListItem", position: 2, name: "Areas we cover", item: url },
  ],
}

const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": url,
  name: "Areas we cover",
  description,
  url,
  about: { "@id": `${SITE}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: AREAS.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Guaranteed rent ${plain(a.name)}`,
      url: `${SITE}/guaranteed-rent/${a.slug}`,
    })),
  },
}

/** Every area page, grouped by region. The footer lists regions only, so this is the full index. */
export default function Areas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />

      <Navbar />
      <main>
        <section className="light-glow px-4 pt-32 pb-12 sm:px-6 lg:pt-40 lg:pb-14">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="font-body text-xs text-grey-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-gold-dark">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-charcoal">Areas we cover</li>
              </ol>
            </nav>
            <h1 className="display mt-8 text-[2.2rem] sm:text-[3.1rem] md:text-[3.6rem]">
              Areas <strong className="gold-text">we cover</strong>
            </h1>
            <p className="mt-6 max-w-2xl font-body text-[1.02rem] font-light leading-[1.85] text-grey-600">
              Landlords: choose your region, county or town to see how guaranteed rent works there.
              Looking for homes for your organisation in one of these areas?{" "}
              <Link href="/need-homes" className="font-medium text-gold-deep underline underline-offset-4 hover:text-gold-dark">
                Tell us what you need
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="sr-only">Regions, counties and towns</h2>
          <ul className="mx-auto max-w-6xl gap-5 sm:columns-2 lg:columns-3">
            {REGIONS.map((r) => (
              <li key={r.slug} className="card mb-5 break-inside-avoid p-7">
                <h3 className="font-display text-[1.15rem] font-semibold text-charcoal">
                  <Link href={`/guaranteed-rent/${r.slug}`} className="transition-colors hover:text-gold-dark">
                    {plain(r.name)} <span aria-hidden="true" className="text-gold">&rarr;</span>
                  </Link>
                </h3>
                <ul className="mt-3 space-y-0.5 font-body text-[0.92rem] empty:hidden">
                  {getChildren(r.slug).map((c) => {
                    const towns = getChildren(c.slug)
                    return (
                      <li key={c.slug}>
                        <Link href={`/guaranteed-rent/${c.slug}`} className="inline-block py-1 text-charcoal transition-colors hover:text-gold-dark">
                          {c.name}
                        </Link>
                        {towns.length > 0 && (
                          <ul className="flex flex-wrap gap-x-4 text-[0.85rem]">
                            {towns.map((t) => (
                              <li key={t.slug}>
                                <Link href={`/guaranteed-rent/${t.slug}`} className="inline-block py-1 text-grey-600 transition-colors hover:text-gold-dark">
                                  {t.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
                {alsoCovers(r) && (
                  <p className="mt-3 font-body text-[0.85rem] leading-relaxed text-grey-600">{alsoCovers(r)}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-cream px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="display text-center text-[1.7rem] sm:text-[2.1rem]">
              How can <strong className="gold-text">we help?</strong>
            </h2>
            <ContactChoices className="mt-8" />
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

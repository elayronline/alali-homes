import Link from "next/link"
import { REGIONS } from "@/lib/areas"

/** Region names only: the counties and towns live on /areas. */
export function AreasWeCover() {
  return (
    <section id="areas" className="bg-white px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <span className="eyebrow eyebrow-center">Where We Operate</span>
        <h2 className="display mt-5 text-[1.9rem] sm:text-[2.4rem] md:text-[2.8rem]">
          Areas <strong className="gold-text">we cover</strong>
        </h2>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {REGIONS.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/guaranteed-rent/${r.slug}`}
                className="block rounded-full border border-gold/40 px-5 py-2.5 font-body text-[0.92rem] text-charcoal transition-colors hover:border-gold hover:bg-gold-pale/50"
              >
                {r.name.replace(/^the /, "")}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/areas" className="btn btn-outline-dark btn-arrow">See every county and town</Link>
        </p>
      </div>
    </section>
  )
}

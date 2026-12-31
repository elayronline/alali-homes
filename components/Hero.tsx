"use client"

import { ContactChoices } from "@/components/ContactChoices"
import { AREAS } from "@/lib/areas"
import { Skyline } from "@/components/Skyline"

/** CSS entrance: class + stagger delay via a custom property. */
const rise = (delay = 0) => ({ style: { "--rise-delay": `${delay}s` } as React.CSSProperties })


export function Hero() {
  const areaNames = AREAS.filter((a) => a.kind !== "town").map((a) => a.name.replace(/^the /, ""))
  const strip = [...areaNames, ...areaNames]

  return (
    <section id="hero" className="light-glow relative overflow-hidden bg-white">
      <Skyline />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-36 pb-20 sm:px-6 lg:pt-44 lg:pb-28">
        <div className="flex max-w-4xl flex-col items-start">
          <span className="eyebrow">
            Guaranteed Rent for Landlords
          </span>

          <h1 className="display mt-8 text-[2.35rem] sm:text-[3.4rem] md:text-[4.3rem]">
            Guaranteed Rent.{" "}
            <br />
            Zero Voids.{" "}
            <br />
            <strong className="gold-text">No Management Hassle.</strong>
          </h1>

          <p {...rise(0.2)} className="rise mt-7 max-w-xl max-sm:order-1 font-body text-[1.02rem] font-light leading-[1.85] text-grey-600">
            We lease everything from studios and 1-bed flats to 4+ bed homes, HMOs of any size, whole blocks of flats and converted buildings.
            You receive a fixed rent for the agreed term and we provide full property management and dedicated support for tenants and
            occupants, and keep your property professionally maintained for the whole term.
          </p>

          {/* On a phone the two choices come straight after the headline, above the paragraph */}
          <div {...rise(0.3)} className="rise mt-8 w-full max-w-2xl sm:mt-10">
            <ContactChoices />
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-gold/15 bg-cream">
        <div className="overflow-hidden py-4">
          <div className="marquee items-center gap-10 font-body text-[0.7rem] uppercase tracking-[0.28em] text-grey-500">
            {strip.map((n, i) => (
              <span key={`${n}-${i}`} className="flex items-center gap-10">
                {n}
                <span className="h-1 w-1 rounded-full bg-gold/70" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

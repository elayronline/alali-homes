"use client"

import { motion } from "framer-motion"

/**
 * The ICO registration and insurance are held by Alali Property Partners Ltd, so each badge names
 * that company. The ICO does not allow its logo to be used without consent.
 */
const badges = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 12l3 3 5-6" />
      </svg>
    ),
    title: "Companies House Registered",
    subtitle: "Alali Homes Ltd · No. 17095100",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 018 0v4M12 15v2" />
      </svg>
    ),
    title: "Registered with the ICO",
    subtitle: "Alali Property Partners Ltd · ZC333043",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Professional Indemnity Insurance",
    subtitle: "Alali Property Partners Ltd",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    ),
    title: "Written Corporate Leases",
    subtitle: "Rent, term and notice agreed upfront",
  },
]

export function TrustCompliance() {
  return (
    <section id="about" className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="eyebrow eyebrow-center">About Alali Homes</span>
          <h2 className="display mt-5 text-[1.9rem] sm:text-[2.4rem] md:text-[2.9rem]">
            Registered, Transparent &amp; <strong className="gold-text">Accountable</strong>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-body text-[0.98rem] font-light leading-[1.85] text-grey-600">
            Alali Homes Ltd is a UK-registered corporate lettings company. We take properties on
            corporate leases, pay landlords a guaranteed rent every month for the agreed term, and
            provide full property management and dedicated support for tenants and occupants throughout.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card flex items-center gap-5 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold-pale text-gold-deep">
                {badge.icon}
              </div>
              <div>
                <h3 className="font-display text-[0.95rem] font-semibold text-charcoal">{badge.title}</h3>
                <p className="mt-1 font-body text-[0.8rem] font-light text-grey-600">{badge.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center font-body text-[0.78rem] tracking-wide text-grey-500">
          Registered office: 86-90 Paul Street, London, EC2A 4NE
        </p>
      </div>
    </section>
  )
}

"use client"

import { usePathname } from "next/navigation"
import { scrollToSection } from "@/lib/smoothScroll"

/**
 * The one question every visitor has to answer. Used by the homepage hero, the menu and /areas.
 * Never state a lease length on the landlord choice: guaranteed rent is for the agreed lease term.
 */
export const LET_CHOICE = { label: "I have a property to let", href: "/#contact-form" }
export const NEED_CHOICE = { label: "I need homes", href: "/need-homes" }

const cardClass =
  "group flex items-center justify-between gap-4 rounded-xl p-5 text-left transition-all duration-300 hover:-translate-y-0.5 sm:p-6"
const titleClass = "block font-display text-[1.05rem] font-semibold text-charcoal"
const arrow = <span aria-hidden="true" className="text-lg text-charcoal transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>

export function ContactChoices({ className = "" }: { className?: string }) {
  const onHome = usePathname() === "/"
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {/* Plain anchors, as in the menu: a full navigation reliably lands on a homepage section */}
      <a
        href={LET_CHOICE.href}
        onClick={(e) => {
          if (!onHome) return
          e.preventDefault()
          scrollToSection("contact-form")
        }}
        className={`${cardClass} bg-gradient-to-br from-gold-light via-gold to-[#b08f42] shadow-[0_18px_36px_-18px_rgba(198,162,78,0.85)]`}
      >
        <span>
          <span className={titleClass}>{LET_CHOICE.label}</span>
          <span className="mt-1 block text-balance font-body text-[0.85rem] text-charcoal">Guaranteed rent for the agreed lease term</span>
        </span>
        {arrow}
      </a>
      <a
        href={NEED_CHOICE.href}
        className={`${cardClass} border border-gold/50 bg-white shadow-[0_18px_36px_-24px_rgba(13,13,13,0.35)] hover:border-gold`}
      >
        <span>
          <span className={titleClass}>{NEED_CHOICE.label}</span>
          <span className="mt-1 block text-balance font-body text-[0.85rem] text-grey-600">Contact us to see if we have a property available in your area</span>
        </span>
        {arrow}
      </a>
    </div>
  )
}

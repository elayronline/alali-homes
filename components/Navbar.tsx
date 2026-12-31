"use client"

import { useState, useEffect, useRef } from "react"
import { Logo } from "./Logo"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LET_CHOICE, NEED_CHOICE } from "@/components/ContactChoices"
import { scrollToSection } from "@/lib/smoothScroll"

const NEED_HOMES = "/need-homes"
/** Pages with their own form and FAQ under the same ids, so homepage section links must leave them. */
const OCCUPIER_PATHS = [NEED_HOMES, "/corporate-housing", "/housing-for-councils-and-charities"]
const OWN_SECTIONS = [...OCCUPIER_PATHS, "/agents"]

/** Everything a landlord might look for, grouped so the top level stays short. */
const landlordLinks = [
  { label: "Guaranteed rent", href: "/#landlords" },
  { label: "HMO guaranteed rent", href: "/hmo-guaranteed-rent" },
  { label: "Corporate lets", href: "/corporate-lets" },
  { label: "How it works", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
]

const pageLinks = [
  { label: "Need homes?", href: NEED_HOMES },
  { label: "Agents", href: "/agents" },
  { label: "Areas", href: "/areas" },
  { label: "About", href: "/#about" },
]

const LANDLORD_SECTIONS = ["landlords", "properties", "process", "faq"]

/**
 * A menu link. Links to a homepage section (/#id) scroll in place when the current page has
 * that section, and otherwise do a full navigation: client-side routing with a hash was
 * dropping the first click after load. Pages in OWN_SECTIONS reuse some of the ids for their
 * own content, so section links always leave them.
 */
function MenuLink({
  href,
  onNavigate,
  className,
  current,
  children,
}: {
  href: string
  onNavigate: () => void
  className: string
  current?: boolean
  children: React.ReactNode
}) {
  const pathname = usePathname()
  if (!href.includes("#")) {
    return (
      <Link href={href} onClick={onNavigate} className={className} aria-current={current ? "page" : undefined}>
        {children}
      </Link>
    )
  }
  const [page, id] = href.split("#")
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        onNavigate()
        const here = page === NEED_HOMES ? OCCUPIER_PATHS.includes(pathname) : !OWN_SECTIONS.includes(pathname)
        if (here && document.getElementById(id)) {
          e.preventDefault()
          scrollToSection(id)
        }
      }}
    >
      {children}
    </a>
  )
}

const chevron = (open: boolean) => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

type OpenMenu = "landlords" | "contact" | null

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const [activeSection, setActiveSection] = useState("")
  const barRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const onHome = pathname === "/"

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      // Active section detection
      const sections = ["landlords", "properties", "areas", "process", "about", "faq", "contact"]
      const navHeight = 100
      let current = ""
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= navHeight + 100) {
            current = id
          }
        }
      }
      setActiveSection(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  // An open dropdown closes on Escape (focus goes back to its button) or a click elsewhere
  useEffect(() => {
    if (!openMenu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpenMenu(null)
      document.getElementById(`menu-button-${openMenu}`)?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [openMenu])

  const close = () => {
    setMobileOpen(false)
    setOpenMenu(null)
  }
  const toggle = (menu: OpenMenu) => setOpenMenu((m) => (m === menu ? null : menu))

  const isActive = (href: string) => {
    if (href === "/areas") return pathname === "/areas" || pathname.startsWith("/guaranteed-rent/") || (onHome && activeSection === "areas")
    if (href === NEED_HOMES) return OCCUPIER_PATHS.includes(pathname)
    if (!href.includes("#")) return pathname === href
    return onHome && activeSection === href.split("#")[1]
  }
  const landlordsActive =
    pathname === "/hmo-guaranteed-rent" || pathname === "/corporate-lets" || (onHome && LANDLORD_SECTIONS.includes(activeSection))

  const contactChoices = [
    { ...LET_CHOICE, hint: "For landlords" },
    { ...NEED_CHOICE, href: `${NEED_HOMES}#contact-form`, hint: "For organisations" },
  ]

  const topLink = (active: boolean) =>
    `cursor-pointer whitespace-nowrap font-body text-[0.78rem] font-medium uppercase tracking-[0.12em] transition-colors ${
      active ? "text-gold-deep" : "text-charcoal hover:text-gold-dark"
    }`
  const panel = (open: boolean) =>
    `absolute top-full rounded-xl border border-gold/20 bg-white p-2 shadow-[0_30px_60px_-30px_rgba(13,13,13,0.4)] transition-all duration-200 ${
      open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
    }`
  const panelItem = "block rounded-lg px-4 py-2.5 transition-colors hover:bg-gold-pale/50"

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/92 shadow-sm" : "bg-white/80"
      }`}
      style={{
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(198, 162, 78, 0.18)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" onClick={(e) => { if (onHome) { e.preventDefault(); scrollToSection("hero") } }} className="cursor-pointer" aria-label="Alali Homes home">
          <Logo variant="dark" />
        </Link>

        {/* Desktop nav */}
        <div
          ref={barRef}
          className="hidden items-center gap-8 lg:flex xl:gap-10"
          onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null) }}
        >
          <div className="relative">
            <button
              id="menu-button-landlords"
              type="button"
              onClick={() => toggle("landlords")}
              aria-expanded={openMenu === "landlords"}
              aria-controls="menu-landlords"
              className={`flex items-center gap-1.5 ${topLink(landlordsActive || openMenu === "landlords")}`}
            >
              Landlords {chevron(openMenu === "landlords")}
            </button>
            <div id="menu-landlords" className={`${panel(openMenu === "landlords")} -left-4 mt-9 w-60`}>
              {landlordLinks.map((l) => (
                <MenuLink key={l.href} href={l.href} onNavigate={close} current={pathname === l.href} className={`${panelItem} font-body text-[0.92rem] ${pathname === l.href ? "text-gold-deep" : "text-charcoal"}`}>
                  {l.label}
                </MenuLink>
              ))}
            </div>
          </div>

          {pageLinks.map((l) => (
            <MenuLink key={l.href} href={l.href} onNavigate={close} current={pathname === l.href} className={topLink(isActive(l.href))}>
              {l.label}
            </MenuLink>
          ))}

          <div className="relative">
            <button
              id="menu-button-contact"
              type="button"
              onClick={() => toggle("contact")}
              aria-expanded={openMenu === "contact"}
              aria-controls="menu-contact"
              className="btn btn-gold !px-6 !py-2.5 !text-[0.78rem] uppercase !tracking-[0.12em]"
            >
              Get In Touch {chevron(openMenu === "contact")}
            </button>
            <div id="menu-contact" className={`${panel(openMenu === "contact")} right-0 mt-7 w-72`}>
              {contactChoices.map((c) => (
                <MenuLink key={c.href} href={c.href} onNavigate={close} className={panelItem}>
                  <span className="block font-display text-[0.95rem] font-semibold text-charcoal">{c.label}</span>
                  <span className="mt-0.5 block font-body text-[0.82rem] text-grey-600">{c.hint}</span>
                </MenuLink>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex cursor-pointer flex-col gap-1.5 p-2 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block h-0.5 w-6 bg-charcoal transition-all ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-charcoal transition-all ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-charcoal transition-all ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="region"
        aria-label="Mobile navigation"
        className={`bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? "visible max-h-[calc(100dvh-4.5rem)] overflow-y-auto" : "invisible max-h-0 overflow-hidden"
        }`}
      >
        <div className="border-t border-grey-200 px-6 pt-5 pb-6">
          <p className="font-body text-base font-medium uppercase tracking-wide text-charcoal">Landlords</p>
          <div className="mt-1 grid grid-cols-2 gap-x-4 border-b border-gold/15 pb-3">
            {landlordLinks.map((l) => (
              <MenuLink key={l.href} href={l.href} onNavigate={close} current={pathname === l.href} className={`flex items-center font-body text-[0.92rem] ${pathname === l.href ? "text-gold-deep" : "text-grey-600"}`}>
                {l.label}
              </MenuLink>
            ))}
          </div>
          <div className="mt-2 flex flex-col">
            {pageLinks.map((l) => (
              <MenuLink key={l.href} href={l.href} onNavigate={close} current={pathname === l.href} className={`flex items-center font-body text-base font-medium uppercase tracking-wide ${isActive(l.href) ? "text-gold-deep" : "text-charcoal"}`}>
                {l.label}
              </MenuLink>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            {contactChoices.map((c, i) => (
              <MenuLink key={c.href} href={c.href} onNavigate={close} className={`btn w-full ${i === 0 ? "btn-gold" : "btn-outline-dark"}`}>
                {c.label}
              </MenuLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

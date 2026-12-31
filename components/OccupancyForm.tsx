"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Phone, Mail } from "lucide-react"
import { scrollToSection } from "@/lib/smoothScroll"

const whoOptions = [
  "Company or contractor",
  "Relocation, insurance or booking company",
  "Council",
  "Housing association or charity",
  "Other organisation",
]

/** Whole properties only, matching the stock on the landlord form. No single rooms. */
const typeOptions = [
  "Studio or 1 bed",
  "2 bed",
  "3 bed",
  "4 bed or more",
  "Licensed HMO (whole house)",
  "Whole block of flats",
  "Converted building",
  "Not sure",
]

const termOptions = ["Under 3 months", "3 to 12 months", "1 to 3 years", "3 to 5 years", "Not sure"]

const billsOptions = ["Yes", "No", "Not sure"]

const emptyForm = {
  who: "",
  organisation: "",
  name: "",
  email: "",
  phone: "",
  where: "",
  people: "",
  types: [] as string[],
  when: "",
  term: "",
  budget: "",
  bills: "",
  notes: "",
}

const todayISO = () => new Date().toISOString().slice(0, 10)

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })

// Plain anchor, as in Navbar: a full navigation is what reliably lands on a homepage section.
const landlordForm = "/#contact-form"

const label = "mb-1.5 block font-body text-[0.78rem] font-medium text-charcoal"
const required = <span className="text-gold">*</span>

/**
 * Enquiry form for organisations that need homes. Same Web3Forms inbox as the landlord form
 * (components/CTABanner.tsx); the "Occupancy" subject keeps the two kinds of enquiry apart.
 */
export function OccupancyForm() {
  const [formData, setFormData] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)
  const firstType = useRef<HTMLInputElement>(null)

  const set = (field: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setFormData((f) => ({ ...f, [field]: e.target.value }))

  const toggleType = (type: string) =>
    setFormData((f) => ({
      ...f,
      types: f.types.includes(type) ? f.types.filter((s) => s !== type) : [...f.types, type],
    }))

  // A checkbox group has no native "at least one" rule, so the first box carries the message.
  const noType = formData.types.length === 0
  useEffect(() => {
    firstType.current?.setCustomValidity(noType ? "Please tick at least one type of home." : "")
  }, [noType, submitted])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(false)
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "0c711466-2865-4ee1-97fd-410b7bb92a36",
          subject: `New Occupancy Enquiry, Homes Needed, ${formData.organisation}`,
          from_name: "Alali Homes Website, Occupancy",
          replyto: formData.email,
          _template: "table",
          "Enquiry type": "Occupancy (organisation looking for homes)",
          "Who are you?": formData.who,
          "Organisation name": formData.organisation,
          "Your name": formData.name,
          "Work email": formData.email,
          "Phone number": formData.phone || "Not provided",
          "Where do you need homes?": formData.where,
          "How many people?": formData.people,
          // Option order, not the order the boxes were ticked in
          "What type of homes?": typeOptions.filter((s) => formData.types.includes(s)).join(", "),
          "When do you need them?": formatDate(formData.when),
          "How long for?": formData.term,
          "What is your budget?": formData.budget || "Not provided",
          "Does your budget include bills?": formData.bills || "Not provided",
          "Anything else we should know?": formData.notes || "No additional details",
          "Sent from page": window.location.pathname,
        }),
      })
      if (res.ok) {
        setSubmitted(true)
        // The form is much taller than the thank you message, so bring the message into view.
        window.setTimeout(() => scrollToSection("occupancy-form"), 50)
      } else setError(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-white px-4 py-20 sm:px-6 sm:py-28">
      {/* The anchor is the whole card, so on a phone the button lands on the heading, not past it */}
      <div id="contact-form" className="mx-auto grid max-w-6xl scroll-mt-24 overflow-clip rounded-2xl shadow-[0_40px_80px_-48px_rgba(13,13,13,0.25)] lg:grid-cols-[0.75fr_1.25fr]">
        <div className="light-glow relative border border-gold/15 p-9 sm:p-12 lg:border-r-0">
          <span className="absolute top-0 left-9 h-px w-28 bg-gradient-to-r from-gold to-transparent sm:left-12" />
          <div className="relative z-10 lg:sticky lg:top-32">
            <span className="eyebrow">Occupancy Enquiry</span>
            <h2 className="display mt-5 text-[1.9rem] sm:text-[2.3rem]">
              Tell us <strong className="gold-text">what you need</strong>
            </h2>
            <p className="mt-5 font-body text-[0.95rem] font-light leading-[1.8] text-grey-600">
              We provide homes through organisations, so we cannot help with individual tenancies.
            </p>
            <p className="mt-5 font-body text-[0.88rem] leading-[1.8] text-grey-600">
              Are you a landlord with a property to offer?{" "}
              <a href={landlordForm} className="font-medium text-gold-deep underline underline-offset-4 transition-colors hover:text-gold-dark">
                Use our landlord form
              </a>
              .
            </p>

            <div className="mt-8 space-y-3 border-t border-gold/15 pt-8">
              <a href="tel:+442045158438" className="flex items-center gap-3 font-body text-[0.95rem] text-charcoal transition-colors hover:text-gold-dark">
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                020 4515 8438
              </a>
              <a href="mailto:info@alalihomes.com" className="flex items-center gap-3 font-body text-[0.95rem] text-charcoal transition-colors hover:text-gold-dark">
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                info@alalihomes.com
              </a>
            </div>
          </div>
        </div>

        <div id="occupancy-form" className="border border-gold/15 bg-white p-6 sm:p-10">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center" role="alert" aria-live="polite">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-pale">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-gold-deep">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-6 max-w-md font-display text-xl font-semibold leading-snug text-charcoal">
                Thank you. We have your details and will be in touch.
              </h3>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setFormData(emptyForm)
                }}
                className="mt-7 cursor-pointer font-body text-sm font-medium text-gold-deep transition-colors hover:text-gold"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" aria-label="Occupancy enquiry for organisations that need homes">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="occ-who" className={label}>Who are you? {required}</label>
                  <select id="occ-who" required value={formData.who} onChange={set("who")} className="field cursor-pointer" style={{ color: formData.who ? undefined : "var(--grey-500)" }}>
                    <option value="" disabled>Select one</option>
                    {whoOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="occ-organisation" className={label}>Organisation name {required}</label>
                  <input id="occ-organisation" type="text" required autoComplete="organization" value={formData.organisation} onChange={set("organisation")} className="field" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="occ-name" className={label}>Your name {required}</label>
                  <input id="occ-name" type="text" required autoComplete="name" value={formData.name} onChange={set("name")} className="field" />
                </div>
                <div>
                  <label htmlFor="occ-email" className={label}>Work email {required}</label>
                  <input id="occ-email" type="email" required autoComplete="email" value={formData.email} onChange={set("email")} className="field" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="occ-phone" className={label}>Phone number</label>
                  <input id="occ-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={set("phone")} className="field" />
                </div>
                <div>
                  <label htmlFor="occ-where" className={label}>Where do you need homes? {required}</label>
                  <input id="occ-where" type="text" required placeholder="Town, postcode or project site" value={formData.where} onChange={set("where")} className="field" />
                </div>
              </div>

              <div>
                <label htmlFor="occ-people" className={label}>How many people? {required}</label>
                <input id="occ-people" type="number" inputMode="numeric" min={1} step={1} required value={formData.people} onChange={set("people")} className="field" />
              </div>

              <fieldset>
                <legend className={label}>What type of homes? {required} <span className="font-normal text-grey-500">(tick all that apply)</span></legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {typeOptions.map((type, i) => (
                    <label
                      key={type}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 font-body text-[0.9rem] text-charcoal transition-colors ${
                        formData.types.includes(type) ? "border-gold bg-gold-pale/50" : "border-grey-200 hover:border-gold/50"
                      }`}
                    >
                      <input
                        ref={i === 0 ? firstType : undefined}
                        type="checkbox"
                        checked={formData.types.includes(type)}
                        onChange={() => toggleType(type)}
                        className="h-4 !min-h-0 w-4 shrink-0 cursor-pointer accent-gold-deep"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="occ-when" className={label}>When do you need them? {required}</label>
                  <input id="occ-when" type="date" required min={todayISO()} value={formData.when} onChange={set("when")} className="field" />
                </div>
                <div>
                  <label htmlFor="occ-term" className={label}>How long for? {required}</label>
                  <select id="occ-term" required value={formData.term} onChange={set("term")} className="field cursor-pointer" style={{ color: formData.term ? undefined : "var(--grey-500)" }}>
                    <option value="" disabled>Select one</option>
                    {termOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="occ-budget" className={label}>What is your budget?</label>
                {/* Two lines on a phone, where the example would otherwise be cut off */}
                <textarea id="occ-budget" rows={1} placeholder="For example, £ per person per night or £ per month" value={formData.budget} onChange={set("budget")} className="field block h-[4.75rem] resize-none sm:h-[3.3rem]" />
              </div>
              <div>
                <label htmlFor="occ-bills" className={label}>Does your budget include bills?</label>
                <select id="occ-bills" value={formData.bills} onChange={set("bills")} className="field cursor-pointer" style={{ color: formData.bills ? undefined : "var(--grey-500)" }}>
                  <option value="">Select one</option>
                  {billsOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="occ-notes" className={label}>Anything else we should know?</label>
                <textarea id="occ-notes" rows={4} placeholder="For example, parking, furniture or accessibility" value={formData.notes} onChange={set("notes")} className="field resize-none" aria-describedby="occ-notes-hint" />
                <p id="occ-notes-hint" className="mt-1.5 font-body text-[0.75rem] text-grey-500">
                  Please do not include names or health details of the people who will live there.
                </p>
              </div>

              {/* Beside the button, so it is on screen when a send fails on this longer form */}
              {error && (
                <div role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-center font-body text-[0.85rem] text-red-600">
                  Sorry, that did not send. Please try again or{" "}
                  <a href="mailto:info@alalihomes.com" className="underline underline-offset-2">email us</a>.
                </div>
              )}

              <button type="submit" disabled={submitting} className="btn btn-gold btn-arrow w-full disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                      <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send my request"
                )}
              </button>
              <p className="text-center font-body text-[0.75rem] text-grey-500">
                We only use your details to deal with your enquiry, and we will ask you before passing them to a landlord.
                Read our <Link href="/privacy" className="text-gold-deep underline underline-offset-2">privacy policy</Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

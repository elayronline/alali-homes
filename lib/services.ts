/**
 * Intent landing pages: one per high-intent search ("HMO guaranteed rent", "corporate lets").
 * Each entry drives a page via components/ServicePage.tsx, and its FAQs feed that page's
 * FAQPage schema. Same content rules as lib/areas.ts: no statistics, never describe who lives
 * in the properties, no turnaround promises.
 */

import type { AreaFAQ } from "@/lib/areas"

export interface ServiceContent {
  slug: string
  /** <title> */
  title: string
  description: string
  eyebrow: string
  h1: string
  h1Gold: string
  strap: string
  /** Shown with a link to /corporate-housing, where organisations may arrive looking for a home. */
  needHomesNote?: string
  intro: string[]
  points: { title: string; text: string }[]
  pointsHeading: string
  faqs: AreaFAQ[]
}

export const HMO_SERVICE: ServiceContent = {
  slug: "hmo-guaranteed-rent",
  title: "HMO Guaranteed Rent for Landlords | Alali Homes",
  description:
    "Guaranteed rent for licensed HMOs: a predictable, fixed monthly rent for the agreed lease term, with full HMO management included and nothing for you to run.",
  eyebrow: "HMO Guaranteed Rent",
  h1: "Guaranteed Rent for",
  h1Gold: "Licensed HMOs",
  strap:
    "We lease existing licensed HMOs and pay you a fixed rent every month for the agreed lease term, whether every room is let or not.",
  intro: [
    "An HMO can be the highest-earning property in a portfolio and the hardest to run. Every room is its own void risk, the licence conditions and the HMO management regulations have to be met all year round, and the day-to-day calls never stop.",
    "Alali Homes takes all of that on. Our company signs a corporate lease on your licensed HMO and pays you one fixed rent every month for the agreed lease term. We manage the property in line with its licence, keep it professionally maintained, and provide dedicated support for tenants and occupants.",
  ],
  pointsHeading: "What HMO landlords get",
  points: [
    {
      title: "One fixed rent for the whole house",
      text: "No more room-by-room voids. You receive the same agreed rent every month for the length of the lease, occupied or not.",
    },
    {
      title: "Licence conditions managed",
      text: "We run the property in line with its HMO licence conditions and the HMO management regulations, and track every certificate renewal.",
    },
    {
      title: "Full HMO management",
      text: "Repairs, regular inspections, communal-area upkeep and dedicated support for tenants and occupants. We cover maintenance, council tax and utility bills, subject to the terms agreed.",
    },
    {
      title: "One tenant: Alali Homes Ltd",
      text: "A single corporate lease with one company, one rent payment and one point of contact, instead of a tenancy for every room.",
    },
    {
      title: "Predictable and hands-off",
      text: "The rent, term, break clause, notice periods and what we cover are all agreed in writing before you sign, so you have peace of mind.",
    },
    {
      title: "Returned in agreed condition",
      text: "The property is professionally maintained throughout and handed back in the condition agreed in the lease, allowing for fair wear and tear.",
    },
  ],
  faqs: [
    {
      q: "Do you take on licensed HMOs?",
      a: "Yes. Existing licensed HMOs are one of our main areas. We take the property on as it is licensed, manage it in line with the licence conditions and HMO management regulations, and pay you a guaranteed rent for the whole lease.",
    },
    {
      q: "Does my HMO need a licence before you take it on?",
      a: "We take on existing licensed HMOs. Mandatory HMO licensing applies across England to HMOs with five or more people forming two or more households, and many councils run additional licensing for smaller HMOs. If your property needs a licence, it should be in place, or the application agreed, before the lease starts.",
    },
    {
      q: "Who holds the HMO licence during the lease?",
      a: "It depends on the property and the council. Who holds the licence and who acts as manager under it are agreed with you in writing before the lease starts, so the licence conditions are always met.",
    },
    {
      q: "Is the rent guaranteed even if rooms are empty?",
      a: "Yes. You receive one fixed rent for the whole property every month for the full term of the lease. Empty rooms are our risk, not yours.",
    },
    {
      q: "How long is the lease on an HMO?",
      a: "The lease term is agreed with you for each property. The term, the rent and any break clause are written into the lease before you commit.",
    },
    {
      q: "Who pays for compliance on an HMO?",
      a: "As the owner, you remain legally responsible for certain safety certificates. We track every renewal and arrange them where agreed. Any works needed before the lease starts, and who pays for them, are agreed in writing before you sign.",
    },
  ],
}

export const CORPORATE_SERVICE: ServiceContent = {
  slug: "corporate-lets",
  title: "Corporate Lets for Landlords | Guaranteed Rent | Alali Homes",
  description:
    "Corporate lets with guaranteed rent: we lease your studio, flat, house, HMO or block and pay a predictable, fixed rent for the agreed lease term.",
  eyebrow: "Corporate Lets",
  h1: "Corporate Lets with",
  h1Gold: "Guaranteed Rent",
  strap:
    "Let your studio, flat, family home, HMO, block of flats or converted building to Alali Homes Ltd, with a fixed rent every month for the agreed lease term and full management included.",
  needHomesNote: "Looking for homes for your organisation instead?",
  intro: [
    "A corporate let, or company let, is a lease where your tenant is a company rather than an individual. With Alali Homes, that company is us: we sign the lease, we pay the rent, and we are responsible for the property for the full term.",
    "You receive a fixed rent every month for the agreed lease term, occupied or not. We provide full property management and dedicated support for tenants and occupants, and keep your property professionally maintained from the first day of the lease to the last.",
  ],
  pointsHeading: "Why landlords choose a corporate let",
  points: [
    {
      title: "Guaranteed monthly rent",
      text: "A fixed rent paid every month for the full term of the lease, whether or not the property is occupied.",
    },
    {
      title: "Zero voids, zero arrears",
      text: "The risk of an empty month or a missed payment sits with Alali Homes Ltd, not with you.",
    },
    {
      title: "A company as your tenant",
      text: "One corporate lease with one UK-registered company, one payment and one point of contact.",
    },
    {
      title: "Full property management",
      text: "Repairs, regular inspections and compliance tracking for the whole lease. We cover maintenance, council tax and utility bills, subject to the terms agreed.",
    },
    {
      title: "Dedicated tenant support",
      text: "Tenants come to us for anything they need, so you never take a call about the property.",
    },
    {
      title: "Landlord peace of mind",
      text: "The rent, term, break clause, notice periods and what we cover are all agreed in writing upfront, so your income is predictable and hands-off.",
    },
  ],
  faqs: [
    {
      q: "What is a corporate let?",
      a: "A corporate let, or company let, is a lease where the tenant is a company rather than an individual. Your tenant is Alali Homes Ltd, so you have one tenant, one rent payment each month and one point of contact for the whole lease.",
    },
    {
      q: "What properties do you take on corporate lets?",
      a: "Studios and 1-bed flats, 2 and 3 bed houses and flats, 4+ bed family homes, licensed HMOs of any size, whole blocks of flats, and converted buildings such as former care homes, hotels and offices. We assess every property individually and make a written rent offer where it is a good fit.",
    },
    {
      q: "How is a corporate let different from a standard tenancy?",
      a: "In a standard tenancy you let to individuals, and you or your agent deal with voids, arrears, repairs and re-lets. In a corporate let with Alali Homes, our company is the tenant, pays you a fixed rent every month for the agreed lease term and manages the property, so those risks and that work sit with us.",
    },
    {
      q: "Is the rent paid if the property is empty?",
      a: "Yes. The rent is guaranteed for the full term of the lease, whether or not the property is occupied.",
    },
    {
      q: "Do I need to furnish the property?",
      a: "It depends on the property. What is included, and anything needed to bring the property to standard before the lease starts, is agreed in writing before you sign.",
    },
    {
      q: "What happens at the end of the lease?",
      a: "We return the property in the condition agreed in the lease, allowing for fair wear and tear. If both sides want to continue, a new term can be agreed.",
    },
  ],
}

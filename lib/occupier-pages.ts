/**
 * Content for the two focused pages for organisations, both rendered by components/OccupierPage.tsx.
 * /need-homes is the overview; these answer the searches it is too general for. "Corporate housing
 * in <town>" is what organisations actually type (Search Console, December 2026).
 *
 * The content rules at the top of lib/need-homes.ts apply here too. In short: whole properties
 * only, nothing is ever "available now", no statistics or response times, no scheme names, and
 * no em dashes or en dashes.
 */

import { AREAS, type AreaFAQ } from "@/lib/areas"

export interface OccupierPageContent {
  slug: string
  /** Short name for the breadcrumb, the footer and links from other pages. */
  name: string
  title: string
  description: string
  keywords: string[]
  h1: string
  h1Gold: string
  strap: string
  /** Opens with a plain answer to "what is this?", which is the part search and AI tools quote. */
  introHeading: string
  intro: string[]
  cardsHeading: string
  cardsGold: string
  cards: { title: string; text: string }[]
  checklistHeading: string
  checklistIntro: string
  checklist: { label: string; text: string }[]
  /** Shows a link to /policies, for organisations that check suppliers before they enquire. */
  policiesNote?: string
  serviceType: string
  alternateName: string[]
  audience: string[]
  faqs: AreaFAQ[]
}

/** Towns and cities with their own page, so every name here is somewhere we already cover. */
export const TOWNS = AREAS.filter((a) => a.kind === "town")
  .map((a) => a.name)
  .sort((a, b) => a.localeCompare(b))

const COVERAGE =
  "London, the South East, the East of England, the South West, Wales, the Midlands, the North West, Yorkshire and the North East"

export const CORPORATE_HOUSING: OccupierPageContent = {
  slug: "corporate-housing",
  name: "Corporate Housing",
  title: "Corporate Housing & Contractor Accommodation | Alali Homes",
  description:
    "Corporate housing for staff, contractors and project teams. Whole homes on a company let. Tell us the town, dates and number of people to find a match.",
  keywords: [
    "corporate housing",
    "corporate housing UK",
    "contractor accommodation",
    "company let properties",
    "corporate accommodation",
    "staff accommodation",
    "worker accommodation",
    "project team accommodation",
    "relocation housing",
    "Alali Homes",
  ],
  h1: "Corporate housing for",
  h1Gold: "staff and contractors",
  strap:
    "Whole homes for your team on a company let. Tell us the town, the dates and the number of people, and we will look for a home to suit.",
  introHeading: "What is corporate housing?",
  intro: [
    "Corporate housing is a home leased to an organisation instead of an individual. Your company signs the lease, known as a company let, and your staff or contractors live in the home.",
    "Alali Homes Ltd leases whole homes from landlords, from studios and 1 bed flats to larger houses, licensed HMOs and blocks of flats. We check what you need against the homes landlords offer us, and agree the lease term and rent with you before anything is signed.",
  ],
  cardsHeading: "Who corporate housing",
  cardsGold: "can suit",
  cards: [
    {
      title: "Contractors and project teams",
      text: "Give us the site postcode and the project dates, and we will look for whole homes within reach of the job.",
    },
    {
      title: "Staff moving for work",
      text: "A flat or family home for someone starting a new role or moving to a new office, leased in your organisation's name.",
    },
    {
      title: "Relocation, insurance and booking companies",
      text: "Homes for the people you are placing. Send us each requirement, or list several areas in one form.",
    },
    {
      title: "Teams sharing a home",
      text: "A larger house or a whole licensed HMO can suit a group, within the number of people the home or its licence allows.",
    },
  ],
  checklistHeading: "What to tell us",
  checklistIntro: "The more of this you can give us, the better we can check it against the homes landlords offer us.",
  checklist: [
    { label: "Where", text: "The town, the postcode or the project site." },
    { label: "When and how long", text: "Your start date and how long you need the home for." },
    { label: "How many people", text: "And whether they can share a home or need their own." },
    { label: "Parking", text: "How many cars or vans you need space for." },
    { label: "Furniture", text: "Whether you need the home furnished." },
    { label: "Budget", text: "What you can pay, and whether that includes bills." },
  ],
  serviceType: "Corporate housing",
  alternateName: ["Contractor Accommodation", "Company Lets", "Corporate Accommodation", "Staff Accommodation", "Worker Accommodation"],
  audience: ["Companies and contractors", "Relocation, insurance and booking companies"],
  faqs: [
    {
      q: "Is corporate housing the same as a company let?",
      a: "They go together. Corporate housing is the home your people live in, and a company let is the lease behind it, where the tenant is your organisation and not the person living there.",
    },
    {
      q: "Do you provide contractor accommodation near a project site?",
      a: "Yes. Tell us the site postcode, the project dates and the number of people, and we will check the homes landlords offer us in that area. We provide whole properties and not single rooms.",
    },
    {
      q: "How is corporate housing different from a hotel or serviced apartment?",
      a: "A hotel or serviced apartment is usually booked by the night or the week. With corporate housing, your organisation leases a whole home for an agreed term and rent. If you only need a few nights, a hotel or serviced apartment is likely to suit you better.",
    },
    {
      q: "How long can we take corporate housing for?",
      a: "Tell us how long you need it for, from a few months up to 5 years. The term is agreed with you before anything is signed.",
    },
    {
      q: "Which towns and cities do you cover for corporate housing?",
      a: `We work with landlords in ${COVERAGE}. That includes ${["Basingstoke", "Birmingham", "Bournemouth", "High Wycombe", "Luton", "Milton Keynes", "Sheffield", "Slough"].join(", ")} and Swindon. Send us the area you need and we will tell you if we have a match.`,
    },
    {
      q: "Is parking included?",
      a: "It depends on the home. Tell us how many cars or vans you have, and we will take it into account when we look for a match.",
    },
    {
      q: "Who pays the bills on a company let?",
      a: "We agree this with you before anything is signed. Tell us in the form whether your budget includes bills.",
    },
    {
      q: "Can our employees rent from you directly?",
      a: "No. The lease is with your organisation, so we cannot help with individual tenancies.",
    },
  ],
}

export const PUBLIC_SECTOR_HOUSING: OccupierPageContent = {
  slug: "housing-for-councils-and-charities",
  name: "Homes for Councils and Charities",
  title: "Homes for Councils & Housing Associations | Alali Homes",
  description:
    "Whole homes leased to councils, housing associations and charities for individuals, families and residents. Tell us the area, dates and type of home you need.",
  keywords: [
    "homes for councils",
    "properties for housing associations",
    "properties to lease for charities",
    "leased accommodation for councils",
    "housing for charities",
    "private sector leasing for councils",
    "HMO for housing associations",
    "Alali Homes",
  ],
  h1: "Homes for councils, housing associations",
  h1Gold: "and charities",
  strap:
    "Whole homes leased to your organisation for the people you house. Tell us the area, the dates and the type of home, and we will look for a match.",
  introHeading: "How leasing a home from us works",
  intro: [
    "Alali Homes Ltd leases homes from landlords and provides them to organisations on an agreed lease term and rent. Your organisation takes the lease with us, and the individuals, families or residents you house live in the home.",
    "You deal with one company for the home and its management, whether you need a single flat or homes in several areas.",
  ],
  cardsHeading: "Homes for",
  cardsGold: "different households",
  cards: [
    { title: "Individuals", text: "Studios and 1 bed flats, each leased as a whole home." },
    { title: "Families", text: "2 and 3 bed homes, and homes with 4 beds or more for larger families." },
    {
      title: "Groups of residents",
      text: "Whole licensed HMOs, for residents who will share a home. The licence limits how many people can live there.",
    },
    { title: "Larger numbers", text: "Whole blocks of flats, and converted buildings such as former care homes, hotels and offices." },
  ],
  checklistHeading: "What to tell us",
  checklistIntro: "Please describe the homes you need, and leave out names and health details of the people who will live there.",
  checklist: [
    { label: "Where", text: "The council area, town or postcodes you need." },
    { label: "Who for", text: "Individuals, families or a group who will share." },
    { label: "How many homes", text: "One home or several, and the number of bedrooms." },
    { label: "Access", text: "Whether you need ground floor or step free homes." },
    { label: "When and how long", text: "Your start date and how long you need the homes for." },
    { label: "Budget", text: "What you can pay, and whether that includes bills." },
  ],
  policiesNote:
    "Checking us as a supplier? Our modern slavery statement, complaints procedure, and our anti-bribery, equality and diversity and privacy policies are published on this site.",
  serviceType: "Homes leased to councils, housing associations and charities",
  alternateName: ["Homes for Councils", "Homes for Housing Associations", "Homes for Charities"],
  audience: ["Councils", "Housing associations and charities"],
  faqs: [
    {
      q: "Can a council lease homes from Alali Homes?",
      a: "Yes. Councils can ask us about homes for individuals and families. Tell us the area, the number of homes, the bedrooms and the dates, and we will check the homes landlords offer us.",
    },
    {
      q: "Can housing associations and charities lease whole properties?",
      a: "Yes. We lease each property as a whole, from a studio to a block of flats. We do not offer single rooms.",
    },
    {
      q: "Can we take a licensed HMO for our residents?",
      a: "Yes, as a whole property. The licence limits how many people can live there, so tell us how many residents you need to house and we will check it against the licence.",
    },
    {
      q: "Who looks after repairs and safety checks?",
      a: "We coordinate maintenance and repairs, carry out regular inspections and track compliance on the homes we lease. Who does what is agreed with you before anything is signed.",
    },
    {
      q: "What if our residents need support?",
      a: "We provide the home and its management. Tell us how the home will be used and what support your organisation provides, because the property, the lease and any licence all need to suit it.",
    },
    {
      q: "How long can we lease a home for?",
      a: "Tell us how long you need it for, from a few months up to 5 years. The term and the rent are agreed with you before anything is signed.",
    },
    {
      q: "Which council areas do you cover?",
      a: `We work with landlords in ${COVERAGE}. Tell us the council area you need, and we will confirm whether we cover it.`,
    },
    {
      q: "Can someone who needs a home apply to you directly?",
      a: "No. We provide homes through organisations, so we cannot help with individual tenancies.",
    },
  ],
}

export const OCCUPIER_PAGES = [CORPORATE_HOUSING, PUBLIC_SECTOR_HOUSING]

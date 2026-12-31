/**
 * Content for /need-homes: the overview page for organisations looking for homes to occupy.
 * The two focused pages it links to live in lib/occupier-pages.ts.
 * The FAQs feed both the page and its FAQPage schema, so the two can never drift apart.
 *
 * Content rules (keep them):
 * - Only this page and the ones in lib/occupier-pages.ts speak to occupiers. Landlord pages never
 *   describe who lives in the properties, so do not copy this wording across to them.
 * - Whole properties only, matching the stock landlords offer us. Never offer single rooms.
 * - No statistics, response times, reviews or example properties, and never say a home is
 *   available now. We look for a match among the homes landlords offer us.
 * - Never name the contracts or schemes behind our coverage.
 * - No em dashes or en dashes in visible text.
 */

import type { AreaFAQ } from "@/lib/areas"

export const NEED_HOMES = {
  slug: "need-homes",
  name: "Homes for Organisations",
  title: "Homes for Organisations | Company Lets | Alali Homes",
  description:
    "Whole homes for contractors, staff teams, councils, housing associations and charities. Tell us where, when and how long for, and we will look for a match.",
  eyebrow: "Company Lets for Organisations",
  strap: "Contact us to see if we have a property available in your area. Tell us where, when and how long for, and we will look for homes to suit.",
  cta: "Tell us what you need",
  terms: ["Term and rent agreed with you", "Whole properties, from studios to blocks"],
}

export const WHO_WE_WORK_WITH = [
  { title: "Companies and contractors", text: "Homes for staff and project teams.", href: "/corporate-housing", link: "Corporate housing" },
  { title: "Relocation, insurance and booking companies", text: "Homes for the people you are placing.", href: "/corporate-housing", link: "Housing for placements" },
  { title: "Councils", text: "Homes for individuals and families.", href: "/housing-for-councils-and-charities", link: "Homes for councils" },
  { title: "Housing associations and charities", text: "Homes for your residents.", href: "/housing-for-councils-and-charities", link: "Homes for your residents" },
]

export const WHY_DIRECT_INTRO =
  "Alali Homes Ltd leases homes from landlords and provides them to organisations on an agreed lease term and rent. Landlords offer us their properties directly, and we check what you need against the homes we are offered."

export const WHY_DIRECT = [
  {
    title: "Deal with the company that holds the lease",
    text: "You speak to Alali Homes Ltd, the company that leases the homes from landlords and manages them.",
  },
  {
    title: "Homes checked against your brief",
    text: "Give us the area, type of home, dates and budget. We check the homes landlords offer us against what you asked for.",
  },
  {
    title: "Term and rent agreed first",
    text: "How long you take the home for, the rent and who pays the bills are all agreed with you before anything is signed.",
  },
  {
    title: "Managed by us",
    text: "We coordinate maintenance and repairs, carry out regular inspections and track compliance on the homes we lease.",
  },
  {
    title: "One home or many",
    text: "Ask for a flat, a family home, a licensed HMO, a whole block or a mix. Put everything you need in one form.",
  },
  {
    title: "One enquiry for every area",
    text: "Need homes in more than one place? List them all. You deal with one company across every area we cover.",
  },
]

export const STEPS = [
  { num: "01", title: "Tell us what you need", text: "Fill in the form with the area, dates and number of people." },
  {
    num: "02",
    title: "We look for a match",
    text: "Landlords contact us with homes, and we check which ones could suit you.",
  },
  {
    num: "03",
    title: "We come back to you",
    text: "If we find something suitable, we go through the home and the terms with you. If we cannot help, we will tell you.",
  },
]

export const HOME_TYPES = [
  "Studios and 1 bed flats",
  "2 bed homes",
  "3 bed homes",
  "Homes with 4 beds or more",
  "Licensed HMOs",
  "Blocks of flats",
  "Converted buildings",
]

export const NEED_HOMES_FAQS: AreaFAQ[] = [
  {
    q: "Which areas do you cover?",
    a: "We work with landlords in London, the South East, the East of England, the South West, Wales, the Midlands, the North West, Yorkshire and the North East. If you need somewhere else, please ask.",
  },
  {
    q: "How long can we take a home for?",
    a: "Tell us how long you need, from a few months up to 5 years.",
  },
  {
    q: "Who pays the bills?",
    a: "We agree this with you before anything is signed.",
  },
  {
    q: "How is the rent agreed?",
    a: "The rent depends on the home, the area and how long you need it for. Give us your budget in the form, and we will go through the rent and the terms with you before anything is signed.",
  },
  {
    q: "What is a company let?",
    a: "A company let is a lease where the tenant is an organisation instead of an individual. Your organisation signs the lease with Alali Homes Ltd, and your staff, contractors or residents live in the home.",
  },
  {
    q: "Do you provide contractor and staff accommodation?",
    a: "Yes, as whole properties and not single rooms. Your organisation agrees the lease term and rent with Alali Homes Ltd, and your staff or contractors live in the home. Tell us the area, the dates and the number of people, and we will look for homes to suit.",
  },
  {
    q: "Can councils, housing associations and charities lease homes from you?",
    a: "Yes. Councils can ask us about homes for individuals and families, and housing associations and charities can ask us about homes for their residents.",
  },
  {
    q: "What types of homes can we ask for?",
    a: "Studios and 1 bed flats, 2 and 3 bed homes, homes with 4 beds or more, licensed HMOs, whole blocks of flats, and converted buildings such as former care homes, hotels and offices. We lease each property as a whole, so we do not offer single rooms.",
  },
  {
    q: "Are the homes furnished?",
    a: "It depends on the home. Tell us in the form if you need it furnished, and we will agree what is included with you before anything is signed.",
  },
  {
    q: "Can we take a whole licensed HMO?",
    a: "Yes. A licensed HMO is a shared house with a council licence, for people who are not all one household. It can suit a team or a group who will share a home. The licence limits how many people can live there, so tell us how many you need to house and we will check it against the licence.",
  },
  {
    q: "Can you help individuals looking for a home?",
    a: "We provide homes through organisations, so we cannot help with individual tenancies.",
  },
]

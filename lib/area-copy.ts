/**
 * Shared building blocks for area and town pages: types, stock cards and FAQs.
 * The content rules in lib/areas.ts apply here too.
 */

export type AreaKind = "region" | "county" | "town"

export interface AreaFAQ {
  q: string
  a: string
}

export interface Area {
  slug: string
  name: string
  /** Used in prose: "in Kent", "across London" */
  inName: string
  kind: AreaKind
  /** Parent slug: the region for a county, the county (South) or region (North) for a town */
  parent?: string
  /** Short line under the H1 */
  strap: string
  intro: string[]
  /** The three property types we lease, described for this area */
  stock: { title: string; text: string }[]
  /** "What you get" paragraph */
  properties: string
  /** Towns / boroughs / districts named on the page */
  places: string[]
  placesLabel: string
  faqs: AreaFAQ[]
  /** Short coverage line for the homepage, when the full places list is too long */
  summary?: string
}


export const WHAT_YOU_GET =
  "A fixed rent paid every month for the agreed lease term, whether or not the property is occupied, so your income is predictable. Full property management is included for the whole term: maintenance and repairs, regular inspections, compliance tracking and dedicated support for tenants and occupants. We also cover council tax and utility bills, subject to the terms agreed, so letting your property stays hands-off."

/** Three cards covering the full range we lease: HMOs, homes of every size, blocks and conversions. */
export function stock(hmoPlaces: string, housePlaces: string, blockPlaces: string) {
  return [
    {
      title: "HMOs of any size",
      text: `Licensed HMOs in ${hmoPlaces} and nearby, from smaller shared houses to large HMOs. We take the property on as it is licensed, manage it in line with the licence conditions and pay you a guaranteed rent for the whole lease.`,
    },
    {
      title: "Studios to 4+ bed homes",
      text: `Studios, flats and houses in ${housePlaces}, from 1-bed flats to 4+ bed family homes, leased on a corporate let with full property management included.`,
    },
    {
      title: "Blocks and converted buildings",
      text: `Whole blocks of flats and converted buildings in ${blockPlaces}, including former care homes, hotels and offices, leased on the same guaranteed rent terms.`,
    },
  ]
}

export const SHARED_FAQS: AreaFAQ[] = [
  {
    q: "How does guaranteed rent work?",
    a: "Alali Homes Ltd signs a corporate lease on your property and pays you a fixed rent every month for the agreed lease term, whether or not the property is occupied. We provide full property management throughout, cover maintenance, council tax and utility bills subject to the terms agreed, and return the property in the condition agreed in the lease.",
  },
  {
    q: "What types of property do you take on?",
    a: "Studios and 1-bed flats, 2 and 3 bed houses and flats, 4+ bed family homes, licensed HMOs of any size, whole blocks of flats, and converted buildings such as former care homes, hotels and offices. We assess every property individually and make a written rent offer where it is a good fit.",
  },
  {
    q: "What happens if the property is empty?",
    a: "You are still paid. The rent is guaranteed for the full term of the lease, so voids and arrears are our risk, not yours.",
  },
]

/** Landlords search "guaranteed rent scheme [place]"; answer what we are, plainly. */
export const SCHEME_FAQ = (where: string): AreaFAQ => ({
  q: `Is this a council guaranteed rent scheme in ${where}?`,
  a: `No. Alali Homes Ltd is a private company. We sign a corporate lease with you directly, pay the rent ourselves every month for the whole term and manage the property, so you deal with one company from handover to the end of the lease.`,
})

export const POSTCODE_FAQ = (where: string): AreaFAQ => ({
  q: `Do you take on properties everywhere in ${where}?`,
  a: `We take on properties across ${where}, but coverage can vary street by street. Send us the postcode with your enquiry and we will confirm whether it is an area we are currently taking on before anything else.`,
})

export const LICENSING_FAQ = (where: string): AreaFAQ => ({
  q: `Do you take on licensed HMOs in ${where}?`,
  a: `Yes. Licensing is set by each local council, and mandatory HMO licensing applies across England to HMOs with five or more people forming two or more households. We take existing licensed HMOs in ${where} on as they are licensed, manage them in line with the licence conditions, and agree who holds which responsibilities in writing before the lease starts.`,
})

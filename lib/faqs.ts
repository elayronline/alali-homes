/**
 * Landlord FAQs (homepage) and agent FAQs (/agents). Each page renders its list and builds its
 * FAQPage schema from it, so the two can never drift apart. Property types, HMOs, corporate
 * lets and areas are answered on their own pages, so do not repeat them here.
 *
 * Copy rules: never describe who lives in the properties, never promise a turnaround time,
 * never claim a scheme, accreditation or insurance we have not confirmed, and never
 * suggest that professional indemnity insurance covers the rent.
 */

export interface FAQItem {
  question: string
  answer: string
}

export const landlordFAQs: FAQItem[] = [
  {
    question: "What is guaranteed rent?",
    answer:
      "Guaranteed rent means you receive a fixed rent every month for the agreed lease term, whether or not the property is occupied. Our company signs a corporate lease on your property, pays you the agreed rent and manages the property throughout, so your income is predictable and hands-off.",
  },
  {
    question: "How is the rent actually guaranteed?",
    answer:
      "Alali Homes Ltd signs a legally binding corporate lease with you. The obligation to pay the agreed monthly rent sits with our company for the full term, regardless of occupancy. The rent, payment date, term and responsibilities are all set out in the lease before you sign.",
  },
  {
    question: "Who pays for maintenance, council tax and utilities?",
    answer:
      "We cover maintenance, council tax and utility bills, subject to the terms agreed with you. Exactly what we cover is written into the lease before you sign.",
  },
  {
    question: "How long is the lease, and can I get my property back?",
    answer:
      "The lease term is agreed with you for each property. The term, break clause and notice periods are written into the lease, and we walk you through them before you commit.",
  },
  {
    question: "Do I need permission from my mortgage lender, insurer or freeholder?",
    answer:
      "You may do, so check before you sign. If you have a mortgage, ask your lender whether you need its consent to lease the property to a company. Tell your insurer, because your cover can depend on how the property is let. If you own a leasehold property, check whether your own lease needs the freeholder's consent to sublet. Our written offer sets out the proposed lease terms, so you can show them.",
  },
  {
    question: "Will my property be looked after?",
    answer:
      "Yes. We keep the property professionally maintained throughout the lease, inspect it regularly, and return it to the condition agreed in the lease at the end of the term, allowing for fair wear and tear. Any changes to the property are agreed with you in writing first.",
  },
  {
    question: "Who is responsible for compliance?",
    answer:
      "As the owner, you remain legally responsible for certain safety certificates, such as gas safety, the EICR and the EPC. We track renewals for you and arrange them where agreed. Any works needed before the lease starts, and who pays for them, are agreed in writing before you sign.",
  },
]

export const agentFAQs: FAQItem[] = [
  {
    question: "How does the referral work?",
    answer:
      "You introduce the landlord, and we handle everything from assessing the property to signing the lease. We make a written guaranteed rent offer where the property is a good fit.",
  },
  {
    question: "How much is the referral fee?",
    answer:
      "The fee, and when it is paid, are agreed with you in writing upfront. You earn it for every property we take on.",
  },
  {
    question: "Which properties can I refer?",
    answer:
      "Studios and 1-bed flats, 2 and 3 bed houses and flats, 4+ bed homes, licensed HMOs of any size, whole blocks of flats, and converted buildings such as former care homes, hotels and offices.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "London, the South East, the East of England, the South West, Wales, the Midlands, the North West, Yorkshire and the Humber, and the North East. Coverage can vary by postcode, so send us the address and we will confirm.",
  },
  {
    question: "Do you compete with letting agents?",
    answer:
      "No. We lease properties ourselves. We do not list on Rightmove or compete for management instructions.",
  },
  {
    question: "Do I need to tell my landlord about the referral fee?",
    answer:
      "Yes. Agents are expected to disclose any referral arrangement to their client in line with the Estate Agents Act 1979.",
  },
]

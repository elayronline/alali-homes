import { OccupierPage, occupierMetadata } from "@/components/OccupierPage"
import { PUBLIC_SECTOR_HOUSING as page } from "@/lib/occupier-pages"

export const metadata = occupierMetadata(page)

export default function HousingForCouncilsAndCharities() {
  return <OccupierPage page={page} />
}

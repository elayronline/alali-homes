import { OccupierPage, occupierMetadata } from "@/components/OccupierPage"
import { CORPORATE_HOUSING as page } from "@/lib/occupier-pages"

export const metadata = occupierMetadata(page)

export default function CorporateHousing() {
  return <OccupierPage page={page} />
}

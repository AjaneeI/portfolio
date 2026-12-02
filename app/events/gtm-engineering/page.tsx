import { WorkshopDetail, workshopMetadata } from "../workshop-detail";
import { workshops } from "../workshops";

export const dynamic = "force-dynamic";
const workshop = workshops[0];
export const metadata = workshopMetadata(workshop);
export default function Page() { return <WorkshopDetail workshop={workshop} />; }

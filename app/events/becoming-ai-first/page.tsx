import { WorkshopDetail, workshopMetadata } from "../workshop-detail";
import { workshops } from "../workshops";
import { getWorkshopTime } from "../workshop-clock";

export const dynamic = "force-dynamic";
const workshop = workshops[1];
export async function generateMetadata() { return workshopMetadata(workshop, await getWorkshopTime()); }
export default function Page() { return <WorkshopDetail workshop={workshop} />; }

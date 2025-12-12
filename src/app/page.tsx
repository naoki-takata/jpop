import { getPopulationData } from "@/lib/population";
import { getProjectionData } from "@/lib/projections";
import { HomeClient } from "./HomeClient";

export default async function Home() {
  const { ageGroups, totalPopulation } = await getPopulationData();
  const projectionData = await getProjectionData();

  return <HomeClient ageGroups={ageGroups} totalPopulation={totalPopulation} projectionData={projectionData} />;
}

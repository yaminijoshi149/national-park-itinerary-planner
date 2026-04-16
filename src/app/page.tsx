import { PlannerExperience } from "@/components/PlannerExperience";
import { fallbackParks } from "@/lib/nps/fallbackParks";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <PlannerExperience initialParks={fallbackParks} />
    </div>
  );
}

import { Hero } from "@/components/Hero";
import { ParkSelector } from "@/components/ParkSelector";
import { TripPlanResults } from "@/components/TripPlanResults";
import { TripPreferenceForm } from "@/components/TripPreferenceForm";
import { generateTripPlan } from "@/lib/ai/tripPlanner";
import { fallbackParks } from "@/lib/nps/fallbackParks";
import type { TripRequest } from "@/lib/types";

const sampleRequest: TripRequest = {
  parkCode: "yell",
  startDate: "2026-06-01",
  endDate: "2026-06-03",
  travelers: 2,
  budget: "moderate",
  interests: ["wildlife", "scenic overlooks", "short hikes"],
  pace: "balanced",
};

export default async function Home() {
  const samplePlan = await generateTripPlan(sampleRequest);

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-950">
      <main className="mx-auto flex max-w-4xl flex-col gap-8">
        <Hero />
        <ParkSelector parks={fallbackParks} selectedParkCode={sampleRequest.parkCode} />
        <TripPreferenceForm defaultRequest={sampleRequest} />
        <TripPlanResults plan={samplePlan} />
      </main>
    </div>
  );
}

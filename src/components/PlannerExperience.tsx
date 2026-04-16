"use client";

import { useEffect, useMemo, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { Hero } from "@/components/Hero";
import { LoadingState } from "@/components/LoadingState";
import { ParkSelector } from "@/components/ParkSelector";
import { TripPlanResults } from "@/components/TripPlanResults";
import { TripPreferenceForm } from "@/components/TripPreferenceForm";
import { generateTripPlan } from "@/lib/ai/tripPlanner";
import type { Park, ParksResponse, ParksSource, TripPlan, TripRequest } from "@/lib/types";

const initialRequest: TripRequest = {
  parkCode: "yell",
  numberOfDays: 3,
  travelSeason: "June",
  budget: "moderate",
  interests: ["hiking", "wildlife", "photography"],
  pace: "balanced",
  groupType: "couple",
};

type PlannerExperienceProps = {
  initialParks: Park[];
};

export function PlannerExperience({ initialParks }: PlannerExperienceProps) {
  const [parks, setParks] = useState<Park[]>(initialParks);
  const [parksSource, setParksSource] = useState<ParksSource>("fallback");
  const [isLoadingParks, setIsLoadingParks] = useState(true);
  const [request, setRequest] = useState<TripRequest>(initialRequest);
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedPark = useMemo(
    () => parks.find((park) => park.code === request.parkCode) ?? parks[0] ?? initialParks[0],
    [initialParks, parks, request.parkCode],
  );

  useEffect(() => {
    let isMounted = true;

    async function loadParks() {
      setIsLoadingParks(true);

      try {
        const response = await fetch("/api/parks");

        if (!response.ok) {
          throw new Error("Unable to load parks.");
        }

        const data = (await response.json()) as ParksResponse;
        const nextParks = data.parks.length > 0 ? data.parks : initialParks;

        if (!isMounted) {
          return;
        }

        setParks(nextParks);
        setParksSource(data.source);
        setRequest((currentRequest) => {
          const currentParkExists = nextParks.some(
            (park) => park.code === currentRequest.parkCode,
          );

          return currentParkExists
            ? currentRequest
            : { ...currentRequest, parkCode: nextParks[0].code };
        });
      } catch {
        if (!isMounted) {
          return;
        }

        setParks(initialParks);
        setParksSource("fallback");
      } finally {
        if (isMounted) {
          setIsLoadingParks(false);
        }
      }
    }

    loadParks();

    return () => {
      isMounted = false;
    };
  }, [initialParks]);

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 650));
      const generatedPlan = await generateTripPlan(request, parks);
      setPlan(generatedPlan);
    } catch {
      setError("Planner could not create a mock itinerary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <Hero featuredPark={selectedPark} />
      <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm">
        {isLoadingParks ? (
          <span>Loading park options...</span>
        ) : parksSource === "nps" ? (
          <span>Using live National Park Service park data.</span>
        ) : (
          <span>Using reliable fallback park data while live park data is unavailable.</span>
        )}
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          <ParkSelector
            parks={parks}
            selectedParkCode={request.parkCode}
            onParkChange={(parkCode) => setRequest({ ...request, parkCode })}
          />
          <TripPreferenceForm
            request={request}
            isLoading={isLoading}
            onRequestChange={setRequest}
            onSubmit={handleGeneratePlan}
          />
        </div>
        <div className="space-y-6">
          {isLoading ? <LoadingState message="Generating your mock itinerary..." /> : null}
          {error ? <ErrorState message={error} /> : null}
          {plan ? (
            <TripPlanResults plan={plan} />
          ) : (
            <section className="rounded-lg border border-dashed border-zinc-300 bg-white p-6 text-zinc-700">
              <p className="text-sm font-medium text-emerald-700">Ready when you are</p>
              <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
                Your generated plan will appear here.
              </h2>
              <p className="mt-3 leading-7">
                Pick a park and preferences, then generate a local mock itinerary with
                overview, budget, activities, day plans, and travel tips.
              </p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

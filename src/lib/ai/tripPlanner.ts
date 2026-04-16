import { fallbackParks } from "@/lib/nps/fallbackParks";
import type { TripPlan, TripRequest } from "@/lib/types";

export async function generateTripPlan(request: TripRequest): Promise<TripPlan> {
  const park =
    fallbackParks.find((fallbackPark) => fallbackPark.code === request.parkCode) ??
    fallbackParks[0];

  return {
    park,
    request,
    overview: `A mock ${request.pace} itinerary for ${park.fullName}, built around ${request.interests.join(
      ", ",
    )}.`,
    days: [
      {
        day: 1,
        date: request.startDate,
        title: `Arrive at ${park.name}`,
        summary: "Settle in, visit the main visitor center, and choose a gentle first trail.",
        activities: [
          {
            title: "Visitor center orientation",
            description:
              "Pick up maps, check current conditions, and confirm seasonal closures.",
            durationHours: 1,
            difficulty: "easy",
            category: "planning",
          },
          {
            title: "Scenic overlook walk",
            description:
              "Start with an accessible viewpoint to get familiar with the park landscape.",
            durationHours: 2,
            difficulty: "easy",
            category: "hiking",
          },
        ],
      },
    ],
    budget: {
      lodging: 180,
      food: 90,
      activities: 40,
      transportation: 75,
      total: 385,
    },
    packingTips: [
      "Bring layered clothing for changing park conditions.",
      "Carry refillable water bottles and trail snacks.",
      "Download offline maps before entering low-signal areas.",
    ],
  };
}

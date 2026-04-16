import type { Park, TripRequest } from "@/lib/types";

export function buildTripPlanningPrompt(request: TripRequest, park: Park): string {
  return [
    `Create a ${request.pace} trip plan for ${park.fullName}.`,
    `Trip length: ${request.numberOfDays} days.`,
    `Timing: ${request.travelSeason}.`,
    `Group: ${request.groupType}.`,
    `Budget: ${request.budget}.`,
    `Interests: ${request.interests.join(", ")}.`,
  ].join("\n");
}

import type { Park, TripRequest } from "@/lib/types";

export function buildTripPlanningPrompt(request: TripRequest, park: Park): string {
  return [
    `Create a ${request.pace} trip plan for ${park.fullName}.`,
    `Dates: ${request.startDate} to ${request.endDate}.`,
    `Travelers: ${request.travelers}.`,
    `Budget: ${request.budget}.`,
    `Interests: ${request.interests.join(", ")}.`,
  ].join("\n");
}

import { fallbackParks } from "@/lib/nps/fallbackParks";
import type { ActivityRecommendation, DayPlan, TripPlan, TripRequest } from "@/lib/types";

const activityLibrary: Record<string, ActivityRecommendation> = {
  hiking: {
    title: "Signature trail sampler",
    description: "Choose a well-marked route with room for photos, rest stops, and views.",
    durationHours: 3,
    difficulty: "moderate",
    category: "hiking",
  },
  photography: {
    title: "Golden-hour viewpoint",
    description: "Plan one sunrise or sunset stop where the light does the heavy lifting.",
    durationHours: 2,
    difficulty: "easy",
    category: "photography",
  },
  wildlife: {
    title: "Wildlife watching window",
    description: "Use early morning or dusk for quiet observation from a safe distance.",
    durationHours: 2,
    difficulty: "easy",
    category: "wildlife",
  },
  "scenic drives": {
    title: "Scenic drive loop",
    description: "Link overlooks, picnic stops, and short walks into a low-friction route.",
    durationHours: 4,
    difficulty: "easy",
    category: "scenic drives",
  },
  relaxing: {
    title: "Slow picnic break",
    description: "Leave open space for a quiet meal, journaling, or a low-key nature walk.",
    durationHours: 2,
    difficulty: "easy",
    category: "relaxing",
  },
  "family-friendly": {
    title: "Junior explorer route",
    description: "Pair an easy trail with a visitor center stop and flexible snack breaks.",
    durationHours: 2,
    difficulty: "easy",
    category: "family-friendly",
  },
};

const budgetEstimates = {
  budget: {
    lodging: "$80-$150 per night",
    food: "$35-$55 per day",
    activities: "$0-$40",
    transportation: "$45-$90 per day",
    totalEstimate: "$160-$335 per day",
  },
  moderate: {
    lodging: "$160-$280 per night",
    food: "$60-$95 per day",
    activities: "$40-$110",
    transportation: "$70-$140 per day",
    totalEstimate: "$330-$625 per day",
  },
  luxury: {
    lodging: "$300-$650+ per night",
    food: "$110-$220 per day",
    activities: "$120-$300",
    transportation: "$140-$300 per day",
    totalEstimate: "$670-$1,470+ per day",
  },
};

function buildActivities(interests: string[]): ActivityRecommendation[] {
  const activities = interests
    .map((interest) => activityLibrary[interest])
    .filter((activity): activity is ActivityRecommendation => Boolean(activity));

  return activities.length > 0
    ? activities
    : [activityLibrary.hiking, activityLibrary.photography];
}

function buildDayPlans(request: TripRequest, activities: ActivityRecommendation[]): DayPlan[] {
  return Array.from({ length: request.numberOfDays }, (_, index) => {
    const primaryActivity = activities[index % activities.length];

    return {
      day: index + 1,
      title:
        index === 0
          ? "Arrive, orient, and ease into the park"
          : `${request.pace === "packed" ? "Full" : "Flexible"} day around ${primaryActivity.category}`,
      summary:
        index === 0
          ? "Start with the visitor center, current conditions, and one rewarding low-stress stop."
          : `Build the day around ${primaryActivity.title.toLowerCase()} with enough buffer for weather, parking, and breaks.`,
      activities: [
        primaryActivity,
        {
          title: "Flexible overlook or picnic stop",
          description:
            "Keep one easy backup stop on the plan so the day still works if timing changes.",
          durationHours: 1,
          difficulty: "easy",
          category: "buffer",
        },
      ],
    };
  });
}

export async function generateTripPlan(
  request: TripRequest,
  parks = fallbackParks,
): Promise<TripPlan> {
  const park =
    parks.find((availablePark) => availablePark.code === request.parkCode) ?? fallbackParks[0];
  const recommendedActivities = buildActivities(request.interests);

  return {
    park,
    request,
    overview: `${request.numberOfDays} ${request.numberOfDays === 1 ? "day" : "days"} in ${park.fullName} for a ${request.groupType} trip with a ${request.pace} pace, focused on ${request.interests.join(
      ", ",
    )}.`,
    bestTimeToVisit: `${request.travelSeason} is the planning window for this mock itinerary. Check road, trail, shuttle, and weather updates before booking.`,
    recommendedActivities,
    days: buildDayPlans(request, recommendedActivities),
    budget: budgetEstimates[request.budget],
    travelTips: [
      "Check the official park alerts page before leaving cell service.",
      "Start popular trailheads early and keep one backup stop for each day.",
      "Pack layers, sun protection, water, snacks, and offline maps.",
      "Respect wildlife distances and stay on marked routes.",
    ],
  };
}

export type Park = {
  id: string;
  code: string;
  name: string;
  fullName: string;
  description: string;
  states: string[];
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
  officialUrl?: string;
};

export type TripRequest = {
  parkCode: string;
  numberOfDays: number;
  travelSeason: string;
  budget: "budget" | "moderate" | "luxury";
  interests: string[];
  pace: "relaxed" | "balanced" | "packed";
  groupType: "solo" | "couple" | "family" | "friends";
};

export type ActivityRecommendation = {
  title: string;
  description: string;
  durationHours: number;
  difficulty: "easy" | "moderate" | "strenuous";
  category: string;
};

export type BudgetBreakdown = {
  lodging: string;
  food: string;
  activities: string;
  transportation: string;
  totalEstimate: string;
};

export type DayPlan = {
  day: number;
  title: string;
  summary: string;
  activities: ActivityRecommendation[];
};

export type TripPlan = {
  park: Park;
  request: TripRequest;
  overview: string;
  bestTimeToVisit: string;
  recommendedActivities: ActivityRecommendation[];
  days: DayPlan[];
  budget: BudgetBreakdown;
  travelTips: string[];
};

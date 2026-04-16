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
  startDate: string;
  endDate: string;
  travelers: number;
  budget: "budget" | "moderate" | "premium";
  interests: string[];
  pace: "relaxed" | "balanced" | "active";
};

export type ActivityRecommendation = {
  title: string;
  description: string;
  durationHours: number;
  difficulty: "easy" | "moderate" | "strenuous";
  category: string;
};

export type BudgetBreakdown = {
  lodging: number;
  food: number;
  activities: number;
  transportation: number;
  total: number;
};

export type DayPlan = {
  day: number;
  date: string;
  title: string;
  summary: string;
  activities: ActivityRecommendation[];
};

export type TripPlan = {
  park: Park;
  request: TripRequest;
  overview: string;
  days: DayPlan[];
  budget: BudgetBreakdown;
  packingTips: string[];
};

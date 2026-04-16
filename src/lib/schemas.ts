import { z } from "zod";

export const tripRequestSchema = z
  .object({
    parkCode: z.string().min(1, "Choose a park."),
    numberOfDays: z.number().int().min(1).max(14),
    travelSeason: z.string().min(1, "Choose a month or season."),
    budget: z.enum(["budget", "moderate", "luxury"]),
    interests: z.array(z.string().min(1)).min(1, "Choose at least one interest."),
    pace: z.enum(["relaxed", "balanced", "packed"]),
    groupType: z.enum(["solo", "couple", "family", "friends"]),
  });

export type TripRequestInput = z.infer<typeof tripRequestSchema>;

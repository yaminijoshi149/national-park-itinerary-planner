import { z } from "zod";

export const tripRequestSchema = z
  .object({
    parkCode: z.string().min(1, "Choose a park."),
    startDate: z.string().min(1, "Choose a start date."),
    endDate: z.string().min(1, "Choose an end date."),
    travelers: z.number().int().min(1).max(12),
    budget: z.enum(["budget", "moderate", "premium"]),
    interests: z.array(z.string().min(1)).min(1, "Choose at least one interest."),
    pace: z.enum(["relaxed", "balanced", "active"]),
  })
  .refine((request) => request.endDate >= request.startDate, {
    message: "End date must be on or after the start date.",
    path: ["endDate"],
  });

export type TripRequestInput = z.infer<typeof tripRequestSchema>;

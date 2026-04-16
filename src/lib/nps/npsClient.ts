import { fallbackParks } from "@/lib/nps/fallbackParks";
import type { Park } from "@/lib/types";

export async function fetchNationalParks(): Promise<Park[]> {
  return fallbackParks;
}

export async function fetchParkByCode(parkCode: string): Promise<Park | null> {
  return fallbackParks.find((park) => park.code === parkCode) ?? null;
}

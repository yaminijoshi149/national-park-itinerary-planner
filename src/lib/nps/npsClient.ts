import { fallbackParks } from "@/lib/nps/fallbackParks";
import { normalizePark, type NpsPark } from "@/lib/nps/normalizePark";
import type { Park, ParksResponse } from "@/lib/types";

const NPS_PARKS_ENDPOINT = "https://developer.nps.gov/api/v1/parks";

type NpsParksApiResponse = {
  data?: NpsPark[];
};

function fallbackResponse(): ParksResponse {
  return {
    parks: fallbackParks,
    source: "fallback",
  };
}

export async function fetchNationalParks(): Promise<ParksResponse> {
  const apiKey = process.env.NPS_API_KEY;

  if (!apiKey) {
    return fallbackResponse();
  }

  try {
    const url = new URL(NPS_PARKS_ENDPOINT);
    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("limit", "500");
    url.searchParams.set("fields", "images,entranceFees,operatingHours,activities");

    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 60 * 60 * 12,
      },
    });

    if (!response.ok) {
      return fallbackResponse();
    }

    const payload = (await response.json()) as NpsParksApiResponse;
    const parks = payload.data
      ?.filter((park) => park.designation === "National Park")
      .map(normalizePark)
      .filter((park) => park.code !== "unknown");

    if (!parks || parks.length === 0) {
      return fallbackResponse();
    }

    return {
      parks,
      source: "nps",
    };
  } catch {
    return fallbackResponse();
  }
}

export async function fetchParkByCode(parkCode: string): Promise<Park | null> {
  const { parks } = await fetchNationalParks();
  return parks.find((park) => park.code === parkCode) ?? null;
}

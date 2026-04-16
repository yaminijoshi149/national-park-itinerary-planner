import type { Park } from "@/lib/types";

type NpsImage = {
  url?: string;
  altText?: string;
  title?: string;
  caption?: string;
};

type NpsEntranceFee = {
  cost?: string;
  description?: string;
  title?: string;
};

type NpsOperatingHour = {
  description?: string;
  name?: string;
};

type NpsActivity = {
  id?: string;
  name?: string;
};

export type NpsPark = {
  id?: string;
  parkCode?: string;
  name?: string;
  fullName?: string;
  states?: string;
  designation?: string;
  description?: string;
  latitude?: string;
  longitude?: string;
  url?: string;
  directionsUrl?: string;
  weatherInfo?: string;
  images?: NpsImage[];
  entranceFees?: NpsEntranceFee[];
  operatingHours?: NpsOperatingHour[];
  activities?: NpsActivity[];
};

function parseCoordinate(value?: string): number | undefined {
  if (!value) {
    return undefined;
  }

  const coordinate = Number(value);
  return Number.isFinite(coordinate) ? coordinate : undefined;
}

function splitStates(states?: string): string[] {
  return states
    ? states
        .split(",")
        .map((state) => state.trim())
        .filter(Boolean)
    : [];
}

export function normalizePark(rawPark: NpsPark): Park {
  const code = rawPark.parkCode?.trim() || rawPark.id?.trim() || "unknown";
  const states = splitStates(rawPark.states);
  const fullName = rawPark.fullName?.trim() || rawPark.name?.trim() || "Unknown National Park";
  const activities = rawPark.activities
    ?.map((activity) => activity.name?.trim())
    .filter((activity): activity is string => Boolean(activity));

  return {
    id: rawPark.id?.trim() || code,
    code,
    parkCode: code,
    name: rawPark.name?.trim() || fullName.replace(/\s+National Park$/i, ""),
    fullName,
    location: states.join(", "),
    description: rawPark.description?.trim() || "No park description is available yet.",
    states,
    designation: rawPark.designation?.trim() || "National Park",
    latitude: parseCoordinate(rawPark.latitude),
    longitude: parseCoordinate(rawPark.longitude),
    imageUrl: rawPark.images?.find((image) => image.url)?.url,
    url: rawPark.url,
    officialUrl: rawPark.url,
    directionsUrl: rawPark.directionsUrl,
    weatherInfo: rawPark.weatherInfo,
    highlights: activities?.slice(0, 6),
    activities,
    entranceFees: rawPark.entranceFees
      ?.map((fee) => {
        const cost = fee.cost ? `$${fee.cost}` : undefined;
        return [fee.title, cost, fee.description].filter(Boolean).join(" - ");
      })
      .filter(Boolean),
    operatingHours: rawPark.operatingHours
      ?.map((hours) => [hours.name, hours.description].filter(Boolean).join(" - "))
      .filter(Boolean),
  };
}

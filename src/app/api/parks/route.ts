import { fetchNationalParks } from "@/lib/nps/npsClient";

export const dynamic = "force-dynamic";

export async function GET() {
  const parksResponse = await fetchNationalParks();

  return Response.json(parksResponse);
}

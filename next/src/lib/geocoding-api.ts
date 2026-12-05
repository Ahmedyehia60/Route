import { authenticatedFetch } from "./api";

export type GeocodingCandidate = {
  displayName: string;
  latitude: number;
  longitude: number;
};

export async function searchAddresses(
  query: string,
): Promise<GeocodingCandidate[]> {
  const params = new URLSearchParams({ q: query });
  const response = await authenticatedFetch(
    `/api/geocoding/search?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error("Address search failed");
  }

  const data = (await response.json()) as {
    candidates: GeocodingCandidate[];
  };

  return data.candidates;
}

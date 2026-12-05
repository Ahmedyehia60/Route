import type { Request, Response } from "express";

type GeocodingCandidate = {
  displayName: string;
  latitude: number;
  longitude: number;
};

const cache = new Map<string, GeocodingCandidate[]>();
let lastRequestAt = 0;
let requestQueue: Promise<void> = Promise.resolve();

async function waitForRequestSlot() {
  const currentRequest = requestQueue.then(async () => {
    const waitMs = Math.max(0, 1000 - (Date.now() - lastRequestAt));

    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }

    lastRequestAt = Date.now();
  });

  requestQueue = currentRequest.catch(() => {});
  await currentRequest;
}

export async function searchAddresses(req: Request, res: Response) {
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

  if (query.length < 3 || query.length > 200) {
    return res.status(400).json({ message: "Enter an address to search." });
  }

  const cacheKey = query.toLowerCase();
  const cached = cache.get(cacheKey);

  if (cached) {
    return res.json({ candidates: cached });
  }

  try {
    await waitForRequestSlot();

    const url = new URL("https://photon.komoot.io/api/");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", "5");
    url.searchParams.set("lang", "en");

    const response = await fetch(url, {
      headers: {
        "User-Agent": "RouteFlow-Educational-Project/1.0",
      },
    });

    if (!response.ok) {
      return res
        .status(502)
        .json({ message: "Address search is unavailable." });
    }

    const data = (await response.json()) as {
      features?: Array<{
        geometry?: { coordinates?: [number, number] };
        properties?: {
          name?: string;
          housenumber?: string;
          street?: string;
          city?: string;
          state?: string;
          country?: string;
        };
      }>;
    };

    const candidates = (data.features ?? [])
      .map((feature) => {
        const coordinates = feature.geometry?.coordinates;
        const properties = feature.properties;

        if (!coordinates || !properties) return null;

        const displayName = [
          [properties.housenumber, properties.street || properties.name]
            .filter(Boolean)
            .join(" "),
          properties.city,
          properties.state,
          properties.country,
        ]
          .filter(Boolean)
          .join(", ");

        return {
          displayName,
          longitude: coordinates[0],
          latitude: coordinates[1],
        };
      })
      .filter(
        (candidate): candidate is GeocodingCandidate => candidate !== null,
      );

    cache.set(cacheKey, candidates);
    return res.json({ candidates });
  } catch {
    return res.status(502).json({ message: "Address search failed." });
  }
}

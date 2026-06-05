import { FALLBACK_REVIEWS, type ClientReview } from "@/data/reviews-fallback";

const PLACE_FIELDS = "displayName,rating,userRatingCount,reviews";

type PlacesReview = {
  authorAttribution?: { displayName?: string };
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
};

type PlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
};

async function findPlaceId(apiKey: string): Promise<string | null> {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.id",
    },
    body: JSON.stringify({
      textQuery: "KB Premium Hair Studio 21 Itanhaém SP",
      languageCode: "pt-BR",
      regionCode: "BR",
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { places?: { id?: string }[] };
  return data.places?.[0]?.id ?? null;
}

function mapReviews(details: PlaceDetails): ClientReview[] {
  const raw = details.reviews ?? [];
  return raw
    .filter((r) => r.text?.text && r.rating)
    .map((r) => ({
      author: r.authorAttribution?.displayName ?? "Cliente verificado",
      rating: r.rating ?? 5,
      text: r.text!.text!,
      relativeTime: r.relativePublishTimeDescription,
    }));
}

export async function fetchGoogleReviews(): Promise<{
  reviews: ClientReview[];
  rating: number;
  total: number;
  source: "api" | "fallback";
}> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey) {
    return {
      reviews: FALLBACK_REVIEWS,
      rating: 5,
      total: 56,
      source: "fallback",
    };
  }

  try {
    const id = placeId ?? (await findPlaceId(apiKey));
    if (!id) throw new Error("Place not found");

    const res = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACE_FIELDS,
      },
    });

    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const details = (await res.json()) as PlaceDetails;
    const reviews = mapReviews(details);

    return {
      reviews: reviews.length > 0 ? reviews : FALLBACK_REVIEWS,
      rating: details.rating ?? 5,
      total: details.userRatingCount ?? 56,
      source: reviews.length > 0 ? "api" : "fallback",
    };
  } catch {
    return {
      reviews: FALLBACK_REVIEWS,
      rating: 5,
      total: 56,
      source: "fallback",
    };
  }
}

import { createFileRoute } from "@tanstack/react-router";
import { fetchGoogleReviews } from "@/lib/fetch-google-reviews";

export const Route = createFileRoute("/api/google-reviews")({
  server: {
    handlers: {
      GET: async () => {
        const data = await fetchGoogleReviews();
        return Response.json(data, {
          headers: {
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        });
      },
    },
  },
});

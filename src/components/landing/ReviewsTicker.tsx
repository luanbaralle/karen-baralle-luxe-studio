import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { InfiniteMarquee } from "@/components/landing/InfiniteMarquee";
import { FALLBACK_REVIEWS, REVIEWS_SUMMARY, type ClientReview } from "@/data/reviews-fallback";

function ReviewCard({ review }: { review: ClientReview }) {
  return (
    <div className="flex-shrink-0 w-[min(88vw,380px)] md:w-[420px] px-4 md:px-5">
      <div className="h-full glass px-6 py-7 md:px-8 md:py-9 border border-border/60">
        <div className="flex items-center gap-1 text-gold">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-current" />
          ))}
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-foreground/90 line-clamp-4">
          &ldquo;{review.text}&rdquo;
        </p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
          <span className="text-sm font-medium text-foreground">{review.author}</span>
          {review.relativeTime && (
            <span className="text-[10px] tracking-luxe uppercase text-muted-foreground">
              {review.relativeTime}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function ReviewsTicker() {
  const [reviews, setReviews] = useState<ClientReview[]>(FALLBACK_REVIEWS);
  const [total, setTotal] = useState(REVIEWS_SUMMARY.total);

  useEffect(() => {
    fetch("/api/google-reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { reviews?: ClientReview[]; total?: number } | null) => {
        if (data?.reviews?.length) {
          setReviews(data.reviews);
          if (data.total) setTotal(data.total);
        }
      })
      .catch(() => undefined);
  }, []);

  const track = reviews;

  return (
    <section id="depoimentos" className="relative py-32 md:py-40 overflow-hidden bg-card/40">
      <Reveal>
        <div className="text-center px-6 md:px-10 mb-14">
          <div className="text-[10px] tracking-luxe uppercase text-gold">Depoimentos</div>
          <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
            Confiança que se traduz em{" "}
            <span className="italic gradient-gold-text">fidelidade.</span>
          </h2>
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 text-sm">
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-muted-foreground">
              {REVIEWS_SUMMARY.rating.toFixed(1)} · {total}+ avaliações de clientes
            </span>
            <a
              href={REVIEWS_SUMMARY.locationUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] tracking-luxe uppercase text-gold hover:underline"
            >
              Como chegar
            </a>
          </div>
        </div>
      </Reveal>

      <InfiniteMarquee speed={36} pauseOnHover trackClassName="items-stretch">
        {track.map((review, i) => (
          <ReviewCard key={`${review.author}-${i}`} review={review} />
        ))}
      </InfiniteMarquee>
    </section>
  );
}

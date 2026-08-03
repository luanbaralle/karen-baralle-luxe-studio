import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type InfiniteMarqueeProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
  trackClassName?: string;
  pauseOnHover?: boolean;
};

export function InfiniteMarquee({
  children,
  speed = 48,
  className,
  trackClassName,
  pauseOnHover = false,
}: InfiniteMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const rafRef = useRef<number | undefined>(undefined);
  const [copyCount, setCopyCount] = useState(2);

  useEffect(() => {
    const container = containerRef.current;
    const copy = copyRef.current;
    if (!container || !copy) return;

    const update = () => {
      const containerWidth = container.offsetWidth;
      const copyWidth = copy.offsetWidth;
      if (copyWidth <= 0) return;

      loopWidthRef.current = copyWidth;
      const needed = Math.max(2, Math.ceil((containerWidth + copyWidth) / copyWidth));
      setCopyCount((prev) => (prev === needed ? prev : needed));
      offsetRef.current = 0;
      if (trackRef.current) {
        trackRef.current.style.transform = "translate3d(0, 0, 0)";
      }
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(copy);

    return () => observer.disconnect();
  }, [children]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;

      const loopWidth = loopWidthRef.current;

      if (!pausedRef.current && loopWidth > 0) {
        offsetRef.current -= speed * delta;

        while (offsetRef.current <= -loopWidth) {
          offsetRef.current += loopWidth;
        }

        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [speed, copyCount]);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden", className)}
      onMouseEnter={pauseOnHover ? () => { pausedRef.current = true; } : undefined}
      onMouseLeave={pauseOnHover ? () => { pausedRef.current = false; } : undefined}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {Array.from({ length: copyCount }, (_, index) => (
          <div
            key={index}
            ref={index === 0 ? copyRef : undefined}
            className={cn("flex shrink-0 items-center", trackClassName)}
            aria-hidden={index > 0 ? true : undefined}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

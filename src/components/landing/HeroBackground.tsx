import { useEffect, useRef, useState } from "react";

const DESKTOP_SRC = "/hero/hero.mp4";
const MOBILE_SRC = "/hero/hero-mobile.mp4";
const MOBILE_QUERY = "(max-width: 767px)";

function useIsMobileHero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const isMobile = useIsMobileHero();
  const src = isMobile ? MOBILE_SRC : DESKTOP_SRC;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setReady(false);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onReady = () => setReady(true);

    video.addEventListener("canplay", onReady);
    video.load();
    video.play().catch(() => undefined);

    return () => video.removeEventListener("canplay", onReady);
  }, [src]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <video
        key={src}
        ref={videoRef}
        className={`absolute left-1/2 top-1/2 min-h-full min-w-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{ objectPosition: "center center" }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* Split do vídeo desktop */}
      <div
        className="absolute inset-y-0 left-1/2 z-[1] hidden w-px -translate-x-1/2 bg-black/80 md:block"
        aria-hidden
      />

      {/* Base — escurecimento uniforme */}
      <div className="absolute inset-0 z-[2] bg-black/40 md:bg-black/30" aria-hidden />

      {/* Mobile */}
      <div className="absolute inset-0 z-[2] md:hidden" aria-hidden>
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,rgba(0,0,0,0.92)_22%,rgba(0,0,0,0.7)_48%,rgba(0,0,0,0.65)_62%,rgba(0,0,0,0.94)_100%)]" />
      </div>

      {/* Desktop */}
      <div className="hero-overlay-desktop absolute inset-0 z-[2] hidden md:block" aria-hidden />

      {/* Textura + brilho champagne */}
      <div className="hero-ambient absolute inset-0 z-[3]" aria-hidden />
    </div>
  );
}

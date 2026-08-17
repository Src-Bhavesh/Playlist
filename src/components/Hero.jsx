"use client";
import { useReveal, useParallax } from "@/hooks/useReveal";

const HERO_IMG = "/hero/yaadgaar-hero.jpg";

export default function Hero({ featured, onOpen }) {
  const heroRef = useReveal();
  const bgParallaxRef = useParallax(0.12, 30);

  return (
    <section ref={heroRef} className="reveal hero-old relative overflow-hidden pb-16 sm:pb-24">
      {/* === Photo band — the uploaded artwork as a genuine full-bleed
          background, not a small framed picture === */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[2.6/1] overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          <img
            ref={bgParallaxRef}
            src={HERO_IMG}
            alt=""
            className="hero-parallax-img w-full h-full object-cover"
            style={{ objectPosition: "center 55%" }}
            loading="eager"
          />
        </div>
        <div className="hero-photo-overlay" aria-hidden />
        <div className="hero-photo-grain" aria-hidden />
        <div className="hero-torn-edge" aria-hidden />

        {/* decorative marks over the open sky */}
        <div
          className="absolute hidden lg:block text-6xl opacity-[0.1] pointer-events-none select-none z-[1]"
          style={{ top: "12%", left: "5%", transform: "rotate(-16deg)" }}
          aria-hidden
        >
          📼
        </div>
        <div
          className="absolute hidden lg:block text-5xl opacity-[0.1] pointer-events-none select-none z-[1]"
          style={{ top: "16%", right: "6%", transform: "rotate(12deg)" }}
          aria-hidden
        >
          📻
        </div>

        {/* Title, set into the clear sky at the top of the photo */}
        <div className="absolute inset-x-0 top-0 z-[2] pt-8 sm:pt-10 px-4 text-center">
          <div className="stamp mb-3 inline-block bg-cream shadow-md">
            ⭐ जहाँ से शुरुआत हुई
          </div>
          <h1
            className="font-display text-[2.1rem] sm:text-5xl lg:text-6xl leading-[1.02] text-white drop-shadow-[0_3px_16px_rgba(6,38,64,.6)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Purani <span className="text-sky-soft italic">Yaadein</span>, Hamesha.
          </h1>
          <p
            className="mt-2 text-base sm:text-xl text-white/95 drop-shadow-[0_2px_10px_rgba(6,38,64,.55)]"
            style={{ fontFamily: "var(--font-hindi)" }}
          >
            पुराने गानों की दुनिया — एक जगह
          </p>
        </div>
      </div>

      {/* === Content flowing below the photo, on the paper page === */}
      <div className="relative z-[2] max-w-[760px] mx-auto px-4 sm:px-7 -mt-2 sm:mt-2 text-center flex flex-col items-center">
        <p className="text-base sm:text-lg text-ink-soft max-w-lg leading-relaxed">
          Highway bus radios, barbershop cassettes, 90s Bollywood, regional folk —
          <span className="text-sky-dark font-semibold"> 71 nostalgic playlist sites</span> in
          one place. Click, listen, remember.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <a href="#grid" className="btn-vintage px-6 py-3 rounded-full text-sm cursor-pointer">
            Explore Playlists →
          </a>
          <a
            href="https://runable.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-paper px-6 py-3 rounded-full text-sm cursor-pointer"
          >
            Add Yours
          </a>
        </div>

        {/* Mini stats */}
        <div className="reveal-scale mt-8 inline-flex gap-8 text-center bg-cream/85 border border-fade px-7 py-4 rounded-2xl backdrop-blur-md shadow-lg">
          <div>
            <div className="font-display text-2xl text-sky-dark" style={{ fontFamily: "var(--font-display)" }}>71</div>
            <div className="text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint font-bold mt-0.5">Sites</div>
          </div>
          <div className="w-px bg-fade" />
          <div>
            <div className="font-display text-2xl text-sky-dark" style={{ fontFamily: "var(--font-display)" }}>10</div>
            <div className="text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint font-bold mt-0.5">Vibes</div>
          </div>
          <div className="w-px bg-fade" />
          <div>
            <div className="font-display text-2xl text-sky-dark" style={{ fontFamily: "var(--font-display)" }}>∞</div>
            <div className="text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint font-bold mt-0.5">Yaadein</div>
          </div>
        </div>

        {/* Featured playlist — tilted, taped-on polaroid, like the
            first painting pinned to the page */}
        {featured && (
          <div
            className="polaroid cursor-pointer mt-10 w-[220px] sm:w-[250px]"
            style={{ transform: "rotate(-4deg)", "--rot": "-4deg", padding: "10px 10px 30px" }}
            onClick={() => onOpen(featured.u)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onOpen(featured.u)}
          >
            <div className="tape-torn tc wobble" aria-hidden />
            <div className="img-wrap relative overflow-hidden border-[3px] border-cream outline outline-1 outline-sepia/30 aspect-[4/3]">
              <img
                src={featured.im}
                alt={featured.t}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "data:image/svg+xml," +
                    encodeURIComponent(
                      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450"><rect width="600" height="450" fill="#E7D3AE"/><text x="50%" y="50%" font-family="serif" font-size="26" fill="#6B543E" text-anchor="middle">${featured.t}</text></svg>`
                    );
                }}
              />
              <div className="absolute top-2 left-2 stamp text-[0.55rem] px-1.5 py-0.5 bg-cream/90">Featured</div>
            </div>
            <div className="pt-2 px-0.5">
              <div className="font-display text-sm leading-tight text-ink truncate" style={{ fontFamily: "var(--font-display)" }}>
                {featured.t}
              </div>
              <div className="text-[0.7rem] text-sky-dark font-bold mt-0.5">Tap to visit →</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

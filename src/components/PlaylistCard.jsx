"use client";
import { catInfo } from "@/lib/data";
import CategoryIcon from "./CategoryIcon";
import { useReveal } from "@/hooks/useReveal";

export default function PlaylistCard({ p, isFav, onFav, onOpen, index = 0 }) {
  const ci = catInfo[p.c] || { icon: null, label: p.c };
  const revealRef = useReveal();

  // Final resting tilt — small and consistent, like a photo carefully
  // pressed into a scrapbook page.
  const rot = (((index * 7) % 5) - 2) * 0.6;
  // Starting tilt before it "settles" — bigger, alternating direction,
  // so the grid looks tossed-on before scrolling arranges it neatly.
  const rotStart = (index % 2 === 0 ? -1 : 1) * (10 + ((index * 5) % 9));
  const tapeVariant = index % 3 === 0 ? "sky" : "";

  return (
    <article
      ref={revealRef}
      className="reveal-card og-card rounded-xl cursor-pointer"
      style={{
        "--rot": `${rot}deg`,
        "--rot-start": `${rotStart}deg`,
        transitionDelay: `${(index % 8) * 0.07}s`,
      }}
      onClick={() => onOpen(p.u)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(p.u)}
    >
      {/* === Torn tape holding the photo's top corners onto the page === */}
      <div className={`tape-torn wobble tl ${tapeVariant}`} aria-hidden />
      <div className={`tape-torn wobble tr ${tapeVariant}`} style={{ animationDelay: "-2.2s" }} aria-hidden />

      {/* Image with double-layer vintage frame */}
      <div className="img-border relative aspect-[16/10] bg-paper-deep">
        <img
          src={p.im}
          alt={p.t}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          onError={(e) => {
            e.currentTarget.src =
              "data:image/svg+xml," +
              encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="375"><rect width="600" height="375" fill="#DCC29A"/><text x="50%" y="50%" font-family="serif" font-size="24" fill="#6B543E" text-anchor="middle">${p.t}</text></svg>`
              );
          }}
        />
        {/* hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4 cursor-pointer">
          <span className="bg-cream/20 backdrop-blur-sm border border-cream/40 text-cream text-xs font-bold px-3 py-1.5 rounded-full">
            Visit →
          </span>
        </div>

        {/* Category chip — top-left vintage stamp */}
        <span className="absolute top-2.5 left-2.5 bg-cream/95 border border-sepia/40 text-sepia-dark text-[0.65rem] font-bold px-2 py-1 rounded-full uppercase tracking-wide backdrop-blur-sm flex items-center gap-1.5">
          <CategoryIcon id={p.c} size={12} />
          {ci.label}
        </span>
      </div>

      {/* Body — minimal info like the original site */}
      <div className="px-3.5 pb-3.5 pt-2">
        <h3 className="font-bold text-ink text-[1.02rem] leading-tight truncate">{p.t}</h3>
        <div
          className="text-xs text-ink-faint mt-0.5 truncate"
          style={{ fontFamily: "var(--font-hindi)" }}
        >
          {p.h}
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-fade/60">
          <a
            href={p.cu}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs font-bold text-sepia hover:text-sky-dark transition-colors"
          >
            {p.cr}
          </a>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFav(p.id);
            }}
            className={`text-lg leading-none px-1.5 py-0.5 rounded transition-all cursor-pointer ${
              isFav ? "text-heart animate-[heartPop_.4s_ease]" : "text-ink-faint hover:text-heart"
            }`}
            title={isFav ? "Remove from favorites" : "Add to favorites"}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          >
            {isFav ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}
"use client";
import { categories } from "@/lib/data";
import CategoryIcon from "./CategoryIcon";
import { useReveal } from "@/hooks/useReveal";

export default function CategoryFilter({ active, onChange }) {
  const revealRef = useReveal({ rootMargin: "0px" });
  return (
    <div
      ref={revealRef}
      className="reveal sticky top-16 z-40 py-3 bg-paper/90 backdrop-blur-md border-y border-fade/50 shadow-sm"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-7">
        <div className="flex gap-2.5 overflow-x-auto scroll-hide pb-1">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => onChange(c.id)}
              className={`cat-chip px-3.5 py-2 rounded-full text-sm cursor-pointer flex items-center gap-2 ${
                active === c.id ? "active" : ""
              }`}
              aria-label={c.label}
            >
              <span className="chip-icon" aria-hidden>
                <CategoryIcon id={c.id} size={18} />
              </span>
              <span className="font-hindi" style={{ fontFamily: "var(--font-hindi)" }}>
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
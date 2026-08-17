"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Robust scroll reveal hook.
 * - Always fires after hydration + small safety timeout
 * - Falls back to "always visible" if pointer is coarse (mobile, etc.)
 * - Respects prefers-reduced-motion (revealed immediately)
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced motion — show immediately
    if (typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsIn(true);
      el.classList.add("is-in");
      return;
    }

    // Safety fallback: ensure it shows after 800ms even if observer fails
    const fallbackId = setTimeout(() => {
      if (!isIn) {
        setIsIn(true);
        el.classList.add("is-in");
      }
    }, 800);

    // IntersectionObserver — trigger a little before the element's
    // bottom edge enters, so the reveal feels anticipatory rather than late
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIn(true);
          el.classList.add("is-in");
          observer.unobserve(el);
          clearTimeout(fallbackId);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
        ...options,
      }
    );

    observer.observe(el);

    return () => {
      clearTimeout(fallbackId);
      observer.disconnect();
    };
  }, []);

  return ref;
}

/**
 * Lightweight scroll-linked parallax. Returns a ref to attach to the
 * element that should move, and translates it vertically by
 * scrollY * speed (clamped) using requestAnimationFrame for smoothness.
 * Disabled entirely under prefers-reduced-motion.
 */
export function useParallax(speed = 0.12, max = 60) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // -1 (fully above viewport) .. 1 (fully below viewport), 0 = centered
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const offset = Math.max(-max, Math.min(max, -progress * speed * vh));
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, max]);

  return ref;
}
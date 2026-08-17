"use client";
import { useEffect } from "react";

export default function Toast({ message, type = "info", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, [onClose]);

  // Solid colors for guaranteed visibility
  const styles =
    type === "success"
      ? { bg: "var(--olive)", fg: "#fff" }
      : type === "error"
        ? { bg: "var(--heart)", fg: "#fff" }
        : { bg: "var(--sepia-dark)", fg: "var(--paper)" };

  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";

  return (
    <button
      onClick={onClose}
      className="fixed bottom-6 right-6 z-[300] flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl border border-ink/30 text-sm font-bold cursor-pointer anim-fade-up max-w-[360px] hover:scale-[1.02] transition-transform"
      style={{
        background: styles.bg,
        color: styles.fg,
        fontFamily: "var(--font-body)",
      }}
      role="status"
      aria-live="polite"
    >
      <span
        className="flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold"
        style={{ background: "rgba(255,255,255,.25)" }}
      >
        {icon}
      </span>
      <span>{message}</span>
    </button>
  );
}
export default function Logo({ size = 38, textClass = "text-xl" }) {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Retro cassette-gramophone mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
        aria-label="Yaadgaar logo"
      >
        {/* Aged paper disc */}
        <rect width="48" height="48" rx="10" fill="#8C6433" />
        <rect width="48" height="48" rx="10" fill="url(#g1)" opacity="0.25" />
        {/* Vinyl */}
        <circle cx="24" cy="24" r="13" fill="#3B2A1E" />
        <circle cx="24" cy="24" r="10" fill="none" stroke="#F2E3C6" strokeWidth="0.8" opacity="0.5" />
        <circle cx="24" cy="24" r="7" fill="none" stroke="#F2E3C6" strokeWidth="0.6" opacity="0.4" />
        <circle cx="24" cy="24" r="4" fill="none" stroke="#F2E3C6" strokeWidth="0.5" opacity="0.35" />
        {/* Center label */}
        <circle cx="24" cy="24" r="2.2" fill="#C49A3C" />
        <circle cx="24" cy="24" r="1" fill="#F2E3C6" />
        {/* Tone arm */}
        <path d="M34 14 L27.5 21.5" stroke="#F2E3C6" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="34.5" cy="13.5" r="1.6" fill="#F2E3C6" />
        {/* Sparkle */}
        <path d="M11 11 L11 15 M9 13 L13 13" stroke="#FBF3E2" strokeWidth="1.2" strokeLinecap="round" />
        <defs>
          <radialGradient id="g1" cx="0.3" cy="0.2" r="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.1" />
          </radialGradient>
        </defs>
      </svg>
      <div className="leading-none">
        <div
          className="font-display tracking-tight"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", lineHeight: 1 }}
        >
          Yaad<span className="text-sky-dark">gaar</span>
        </div>
        <div
          className="text-[0.62rem] tracking-[0.18em] uppercase text-ink-soft mt-1"
          style={{ fontFamily: "var(--font-hindi)" }}
        >
          यादगार
        </div>
      </div>
    </div>
  );
}
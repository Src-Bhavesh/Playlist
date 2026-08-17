"use client";
import Logo from "./Logo";

export default function Navbar({ user, favCount, showFavs, onFavs, onAuth, onLogout }) {
  return (
    <header className="nav-old sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-7 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <Logo />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft bg-paper-dark/70 border border-fade px-3 py-1.5 rounded-full">
            🌿 71 sites
          </span>

          {/* Favorites button */}
          <button
            onClick={onFavs}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
              showFavs
                ? "bg-heart/15 border-heart text-heart"
                : "bg-cream border-fade text-ink-soft hover:border-heart hover:text-heart"
            }`}
            title="Favorites"
          >
            <span className={showFavs ? "animate-[heartPop_.4s_ease]" : ""}>♥</span>
            {favCount > 0 && (
              <span className="bg-heart text-cream text-[0.65rem] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {favCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:block text-sm text-ink-soft font-medium max-w-[90px] truncate">
                {user.email?.split("@")[0] || user.name}
              </span>
              <button onClick={onLogout} className="btn-paper text-sm px-3 py-2 rounded-full cursor-pointer">
                Exit
              </button>
            </div>
          ) : (
            <button onClick={onAuth} className="btn-vintage text-sm px-4 py-2 rounded-full cursor-pointer">
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
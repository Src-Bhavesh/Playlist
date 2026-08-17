"use client";
import { useCallback, useMemo, useState, useEffect } from "react";
import { playlists } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import PlaylistCard from "@/components/PlaylistCard";
import AuthModal from "@/components/AuthModal";
import Toast from "@/components/Toast";
import Logo from "@/components/Logo";
import ScrollProgress from "@/components/ScrollProgress";
import { useReveal } from "@/hooks/useReveal";
import { createClient } from "@/lib/supabase/client";

function getLocalFavs() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("y-favs") || "[]");
  } catch {
    return [];
  }
}

export default function Home() {
  const [activeCat, setActiveCat] = useState("all");
  const [showFavs, setShowFavs] = useState(false);
  const [favs, setFavs] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authInfo, setAuthInfo] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  const sectionHeaderRef = useReveal();
  const footerRef = useReveal();
  const supabase = useMemo(() => createClient(), []);

  const showToast = useCallback((msg, type = "info") => {
    setToast({ msg, type, id: Date.now() });
  }, []);

  // Pull this user's favorites from Supabase.
  const loadRemoteFavs = useCallback(
    async (userId) => {
      const { data, error } = await supabase
        .from("favorites")
        .select("playlist_id")
        .eq("user_id", userId);
      if (error) {
        console.error("Failed to load favorites:", error.message);
        showToast("Couldn't load your saved favorites", "error");
        return [];
      }
      return data.map((row) => row.playlist_id);
    },
    [supabase, showToast]
  );

  // One-time merge: if someone favorited playlists as a guest and then
  // signs in, carry those over into their account instead of losing them.
  const migrateLocalFavsToRemote = useCallback(
    async (userId) => {
      const local = getLocalFavs();
      if (local.length === 0) return;
      const rows = local.map((playlist_id) => ({ user_id: userId, playlist_id }));
      const { error } = await supabase.from("favorites").upsert(rows, { onConflict: "user_id,playlist_id" });
      if (!error) {
        localStorage.removeItem("y-favs");
      }
    },
    [supabase]
  );

  // Track auth state — on mount, and on every sign-in/sign-out.
  useEffect(() => {
    let active = true;

    async function init() {
      const {
        data: { user: current },
      } = await supabase.auth.getUser();

      if (!active) return;

      if (current) {
        setUser(current);
        await migrateLocalFavsToRemote(current.id);
        setFavs(await loadRemoteFavs(current.id));
      } else {
        setUser(null);
        setFavs(getLocalFavs());
      }
      setHydrated(true);
    }
    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!active) return;
      if (session?.user) {
        setUser(session.user);
        if (event === "SIGNED_IN") {
          await migrateLocalFavsToRemote(session.user.id);
        }
        setFavs(await loadRemoteFavs(session.user.id));
      } else {
        setUser(null);
        setFavs(getLocalFavs());
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFav = useCallback(
    async (id) => {
      if (!user) {
        // Guests can still favorite locally; it gets migrated on sign-in.
        const next = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
        setFavs(next);
        localStorage.setItem("y-favs", JSON.stringify(next));
        return;
      }

      const isFav = favs.includes(id);
      const next = isFav ? favs.filter((x) => x !== id) : [...favs, id];
      setFavs(next); // optimistic update

      const { error } = isFav
        ? await supabase.from("favorites").delete().eq("user_id", user.id).eq("playlist_id", id)
        : await supabase.from("favorites").upsert({ user_id: user.id, playlist_id: id });

      if (error) {
        setFavs(favs); // revert on failure
        showToast("Couldn't save that — try again", "error");
      }
    },
    [user, favs, supabase, showToast]
  );

  const toggleFavsView = useCallback(() => {
    setShowFavs((v) => !v);
    if (!showFavs) setActiveCat("all");
  }, [showFavs]);

  const openSite = useCallback((url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const filtered = useMemo(() => {
    let l = playlists;
    if (showFavs) l = l.filter((p) => favs.includes(p.id));
    if (activeCat !== "all") l = l.filter((p) => p.c === activeCat);
    return l;
  }, [activeCat, favs, showFavs]);

  const featured = playlists.find((p) => p.fe) || playlists[0];

  const handleSignIn = useCallback(
    async (email, password) => {
      setLoading(true);
      setAuthError(null);
      setAuthInfo(null);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
      } else {
        setShowAuth(false);
        showToast("Welcome back! 🎵", "success");
      }
      setLoading(false);
    },
    [supabase, showToast]
  );

  const handleSignUp = useCallback(
    async (email, password, name) => {
      setLoading(true);
      setAuthError(null);
      setAuthInfo(null);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
      });
      if (error) {
        setAuthError(error.message);
      } else if (data.user && !data.session) {
        // Email confirmation is required before a session exists.
        setAuthInfo("Check your inbox to confirm your email, then sign in.");
      } else {
        setShowAuth(false);
        showToast("Account created! Start saving 🎶", "success");
      }
      setLoading(false);
    },
    [supabase]
  );

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    showToast("Signed out", "info");
  }, [supabase, showToast]);

  return (
    <div className="min-h-screen flex flex-col" id="top">
      <ScrollProgress />
      <Navbar
        user={user}
        favCount={favs.length}
        showFavs={showFavs}
        onFavs={toggleFavsView}
        onAuth={() => {
          setAuthError(null);
          setShowAuth(true);
        }}
        onLogout={handleLogout}
      />

      <Hero featured={featured} onOpen={openSite} />

      <CategoryFilter
        active={showFavs ? "all" : activeCat}
        onChange={(c) => {
          setActiveCat(c);
          setShowFavs(false);
        }}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-7 pb-14" id="grid">
        {showFavs && (
          <div ref={sectionHeaderRef} className="reveal flex items-center justify-between pt-6 pb-2">
            <div>
              <h2 className="font-display text-2xl text-ink" style={{ fontFamily: "var(--font-display)" }}>
                ♥ Aapki Pasand
              </h2>
              <p className="text-sm text-ink-soft mt-0.5">
                {favs.length} saved playlist{favs.length !== 1 ? "s" : ""}
              </p>
            </div>
            <button onClick={toggleFavsView} className="btn-paper px-4 py-2 rounded-full text-sm cursor-pointer">
              Show All
            </button>
          </div>
        )}

        {!showFavs && (
          <div ref={sectionHeaderRef} className="reveal pt-8 pb-3 flex items-center gap-4">
            <h2
              className="font-display text-2xl sm:text-3xl text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Saari Playlist Sites
            </h2>
            <span className="text-sm text-ink-soft font-semibold bg-paper-dark/60 border border-fade px-3 py-1 rounded-full">
              {filtered.length}/{playlists.length}
            </span>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">{showFavs ? "💔" : "🔍"}</div>
            <h3 className="font-display text-2xl text-ink" style={{ fontFamily: "var(--font-display)" }}>
              {showFavs ? "Abhi koi pasand nahi" : "Kuch nahi mila"}
            </h3>
            <p className="text-ink-soft mt-1">
              {showFavs
                ? "Start exploring and save playlists you love!"
                : "Kisi aur category mein dekhe?"}
            </p>
            {showFavs && (
              <button
                onClick={toggleFavsView}
                className="btn-vintage px-6 py-2.5 rounded-full text-sm mt-5 cursor-pointer"
              >
                Browse All
              </button>
            )}
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 pt-4"
          >
            {filtered.map((p, i) => (
              <PlaylistCard
                key={p.id}
                p={p}
                index={i}
                isFav={favs.includes(p.id)}
                onFav={toggleFav}
                onOpen={openSite}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-paper-dark/70 border-t border-fade/70 mt-auto">
        <div ref={footerRef} className="reveal-stagger max-w-[1280px] mx-auto px-4 sm:px-7 py-10 grid sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <Logo size={34} textClass="text-lg" />
            <p className="text-sm text-ink-soft max-w-[280px] leading-relaxed">
              Purani yaadein, hamesha. A lovingly curated collection of India&apos;s most
              nostalgic music playlist websites.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft mb-3">Explore</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#grid" className="text-ink-soft hover:text-sky-dark transition-colors">
                Saari Playlist Sites
              </a>
              <a
                href="https://runable.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-sky-dark transition-colors"
              >
                Submit Yours
              </a>
              <a
                href="https://saloon.wtf/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-sky-dark transition-colors"
              >
                Deluxe Saloon
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft mb-3">Connect</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href="https://playlist.runable.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-sky-dark transition-colors"
              >
                OG Playlist
              </a>
              <a
                href="https://runable.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-sky-dark transition-colors"
              >
                Made with Runable
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-fade/50 py-4 text-center text-xs text-ink-faint">
          © 2026 Yaadgaar · पुरानी यादों का संगीत
        </div>
      </footer>

      {showAuth && (
        <AuthModal
          onClose={() => {
            setShowAuth(false);
            setAuthError(null);
            setAuthInfo(null);
          }}
          onSignIn={handleSignIn}
          onSignUp={handleSignUp}
          loading={loading}
          error={authError}
          info={authInfo}
        />
      )}

      {toast && (
        <Toast
          key={toast.id}
          message={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
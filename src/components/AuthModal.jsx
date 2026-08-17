"use client";
import { useState } from "react";

export default function AuthModal({ onClose, onSignIn, onSignUp, loading, error, info }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (mode === "login") await onSignIn(email, password);
    else await onSignUp(email, password, name);
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-ink/45 backdrop-blur-sm anim-fade-in"
      onClick={onClose}
    >
      <div
        className="modal-old w-full max-w-[420px] rounded-2xl p-7 sm:p-8 anim-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-ink-soft hover:bg-paper-dark/60 transition cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="text-3xl mb-2">{mode === "login" ? "📻" : "🎙️"}</div>
        <h2 className="font-display text-2xl text-ink" style={{ fontFamily: "var(--font-display)" }}>
          {mode === "login" ? "Welcome Back" : "Join Yaadgaar"}
        </h2>
        <p className="text-sm text-ink-soft mt-1 mb-5">
          {mode === "login"
            ? "Sign in to save your favorite playlists"
            : "Create an account to start saving playlists"}
        </p>

        {error && (
          <div className="mb-4 text-sm font-semibold text-heart bg-heart/10 border border-heart/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        {info && (
          <div className="mb-4 text-sm font-semibold text-sky-dark bg-sky-mist border border-sky-soft rounded-lg px-3 py-2">
            {info}
          </div>
        )}

        <form onSubmit={submit}>
          {mode === "signup" && (
            <div className="mb-3.5">
              <label className="block text-xs font-bold text-ink mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="input-old w-full rounded-lg px-3.5 py-2.5 text-sm"
                required
              />
            </div>
          )}

          <div className="mb-3.5">
            <label className="block text-xs font-bold text-ink mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-old w-full rounded-lg px-3.5 py-2.5 text-sm"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-xs font-bold text-ink mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-old w-full rounded-lg px-3.5 py-2.5 text-sm"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="btn-vintage w-full py-3 rounded-lg text-sm cursor-pointer disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="divider-old text-xs text-ink-faint my-5">or continue with</div>

        <div className="flex gap-3">
          <button disabled className="btn-paper flex-1 py-2.5 rounded-lg text-sm cursor-not-allowed opacity-60">
            🔵 Google
          </button>
          <button disabled className="btn-paper flex-1 py-2.5 rounded-lg text-sm cursor-not-allowed opacity-60">
            ⚫ GitHub
          </button>
        </div>

        <div className="text-center mt-5 text-sm text-ink-soft">
          {mode === "login" ? (
            <>
              Don't have an account?{" "}
              <button onClick={() => setMode("signup")} className="text-sky-dark font-bold hover:underline cursor-pointer">
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have one?{" "}
              <button onClick={() => setMode("login")} className="text-sky-dark font-bold hover:underline cursor-pointer">
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
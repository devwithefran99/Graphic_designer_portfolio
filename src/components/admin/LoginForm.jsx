"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiLock, FiMail, FiArrowRight } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: signInError } = await authClient.signIn.email({
        email,
        password,
        rememberMe: true,
      });

      if (signInError) {
        setError(
          signInError.status === 429
            ? "Too many attempts. Please wait a minute and try again."
            : signInError.status === 401
              ? "Invalid email or password."
              : "Sign-in is not available right now. Please try again later."
        );
        return;
      }

      const { data: session } = await authClient.getSession();

      if (session?.user?.role !== "admin") {
        // A valid non-admin account must not keep a session.
        await authClient.signOut();
        setError("Invalid email or password.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-line bg-page px-11 py-3.5 text-sm text-heading placeholder:text-paragraph/50 transition-all duration-300 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph"
        >
          Email
        </label>

        <div className="relative">
          <FiMail
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-paragraph/60"
          />
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph"
        >
          Password
        </label>

        <div className="relative">
          <FiLock
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-paragraph/60"
          />
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••••"
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <p className="text-center text-[11px] leading-5 text-paragraph/70">
        Admin access only. Public sign-up is disabled.
      </p>
    </form>
  );
}

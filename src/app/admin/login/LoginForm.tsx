"use client";

import { useState, useTransition } from "react";

export function LoginForm({
  returnTo,
  loginAction,
}: {
  returnTo: string;
  loginAction: (password: string, from: string) => Promise<{ error?: string } | void>;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="mt-8 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        startTransition(async () => {
          const result = await loginAction(password, returnTo);
          if (result?.error) setError(result.error);
        });
      }}
    >
      <label className="flex flex-col gap-2 text-xs text-[#8a8782]">
        Password
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-md border border-[#2a2a2a] bg-[#0c0c0c] px-3 py-2 text-sm text-[#e8e6e3] outline-none focus:border-[#4a4a4a]"
        />
      </label>
      {error && <p className="text-xs text-[#c97d7d]">{error}</p>}
      <button
        type="submit"
        disabled={pending || !password}
        className="mt-2 rounded-md bg-[#e8e6e3] px-4 py-2 text-xs font-medium text-[#0c0c0c] disabled:opacity-50"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

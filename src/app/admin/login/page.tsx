import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  ADMIN_SESSION_COOKIE,
  loginWithPassword,
  verifySessionToken,
} from "@/lib/admin-auth";
import { LoginForm } from "./LoginForm";

export const instant = false;

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

async function loginAction(password: string, from: string) {
  "use server";
  const ok = await loginWithPassword(password);
  if (!ok) return { error: "Incorrect password." };
  redirect(from.startsWith("/admin") ? from : "/admin/edit");
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  await connection();
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (await verifySessionToken(token)) {
    redirect("/admin/edit");
  }

  const { from } = await searchParams;
  const returnTo = from && from.startsWith("/admin") ? from : "/admin/edit";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0c0c0c] px-6 text-[#e8e6e3]">
      <div className="w-full max-w-sm rounded-xl border border-[#2a2a2a] bg-[#141414] p-8">
        <h1 className="text-sm font-medium tracking-wide">AYU editor</h1>
        <p className="mt-2 text-xs text-[#8a8782]">Sign in to edit pages.</p>
        <LoginForm returnTo={returnTo} loginAction={loginAction} />
      </div>
    </div>
  );
}

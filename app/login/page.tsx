import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <p className="text-zinc-600">Loading sign-in…</p>
        </main>
      }
    >
      <LoginContent />
    </Suspense>
  );
}

async function LoginContent() {
  const session = await auth();
  if (session?.user) redirect("/");

  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-9">
        <Link className="text-sm font-semibold text-indigo-700" href="/">
          ← Event Ticketing
        </Link>
        <h1 className="mt-7 text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-zinc-600">Sign in to continue to your account.</p>
        <LoginForm />
      </section>
    </main>
  );
}

import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { logoutAction } from "@/app/actions/auth";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-16">
      <section className="w-full max-w-2xl rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">
          Event Ticketing
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Your next great event starts here.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-7 text-zinc-600">
          Create an account or sign in to get started. Event discovery and
          ticketing are coming next.
        </p>
        <Suspense
          fallback={
            <div className="mt-8 h-12 animate-pulse rounded-xl bg-zinc-100" />
          }
        >
          <AuthPanel />
        </Suspense>
      </section>
    </main>
  );
}

async function AuthPanel() {
  const session = await auth();

  if (session?.user) {
    return (
      <div className="mt-8 rounded-2xl bg-indigo-50 p-5">
        <p className="font-semibold">
          Signed in as {session.user.name ?? session.user.email}
        </p>
        <p className="mt-1 text-sm text-zinc-600">
          Account role: {session.user.role.toLowerCase()}
        </p>
        <form action={logoutAction} className="mt-5">
          <button
            className="rounded-xl border border-indigo-200 bg-white px-5 py-3 font-semibold text-indigo-800 hover:bg-indigo-100"
            type="submit"
          >
            Sign out
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Link
        className="rounded-xl bg-indigo-700 px-6 py-3 text-center font-semibold text-white hover:bg-indigo-800"
        href="/register"
      >
        Create account
      </Link>
      <Link
        className="rounded-xl border border-zinc-300 px-6 py-3 text-center font-semibold hover:bg-zinc-50"
        href="/login"
      >
        Sign in
      </Link>
    </div>
  );
}

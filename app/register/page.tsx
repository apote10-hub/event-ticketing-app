import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { RegisterForm } from "./register-form";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <p className="text-zinc-600">Loading registration…</p>
        </main>
      }
    >
      <RegisterContent />
    </Suspense>
  );
}

async function RegisterContent() {
  const session = await auth();
  if (session?.user) redirect("/");

  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-9">
        <Link className="text-sm font-semibold text-indigo-700" href="/">
          ← Event Ticketing
        </Link>
        <h1 className="mt-7 text-3xl font-bold tracking-tight">
          Create your account
        </h1>
        <p className="mt-2 text-zinc-600">
          Your account starts with the attendee role.
        </p>
        <RegisterForm />
      </section>
    </main>
  );
}

import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <section className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
          Access denied
        </p>
        <h1 className="mt-3 text-3xl font-bold">You can’t access this page</h1>
        <p className="mt-3 text-zinc-600">
          Your account does not have the role needed to view this page.
        </p>
        <Link
          className="mt-7 inline-flex rounded-xl bg-indigo-700 px-5 py-3 font-semibold text-white"
          href="/"
        >
          Return home
        </Link>
      </section>
    </main>
  );
}

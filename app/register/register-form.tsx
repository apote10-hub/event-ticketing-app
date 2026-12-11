"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { RegisterState } from "./actions";
import { registerAction } from "./actions";

const initialState: RegisterState = {};

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initialState);

  return (
    <form action={action} className="mt-8 space-y-5">
      <div>
        <label className="block text-sm font-medium" htmlFor="name">
          Name
        </label>
        <input
          autoComplete="name"
          className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
          id="name"
          maxLength={100}
          minLength={2}
          name="name"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium" htmlFor="email">
          Email
        </label>
        <input
          autoComplete="email"
          className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
          id="email"
          name="email"
          required
          type="email"
        />
      </div>
      <div>
        <label className="block text-sm font-medium" htmlFor="password">
          Password
        </label>
        <input
          autoComplete="new-password"
          className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
          id="password"
          minLength={10}
          name="password"
          required
          type="password"
        />
        <p className="mt-2 text-xs text-zinc-500">
          Use 10–72 characters, including a letter and a number.
        </p>
      </div>
      {state.error ? (
        <p aria-live="polite" className="text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p aria-live="polite" className="text-sm text-green-700" role="status">
          {state.success}{" "}
          <Link className="font-semibold underline" href="/login">
            Sign in
          </Link>
        </p>
      ) : null}
      <button
        className="w-full rounded-xl bg-indigo-700 px-4 py-3 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
      <p className="text-center text-sm text-zinc-600">
        Already registered?{" "}
        <Link className="font-semibold text-indigo-700 underline" href="/login">
          Sign in
        </Link>
      </p>
    </form>
  );
}

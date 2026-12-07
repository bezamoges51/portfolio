"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { unlock, type UnlockState } from "./actions";

type Labels = { title: string; body: string; label: string; submit: string; error: string };

export function PasswordForm({ labels }: { labels: Labels }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<UnlockState | null, FormData>(unlock, null);

  useEffect(() => {
    if (state && !state.error) router.refresh();
  }, [state, router]);

  return (
    <div className="my-12 max-w-md rounded-2xl border border-border bg-bg-subtle p-8">
      <h2 className="text-xl font-medium">{labels.title}</h2>
      <p className="mt-2 text-fg-muted">{labels.body}</p>
      <form action={action} className="mt-6 flex flex-col gap-3">
        <label htmlFor="password" className="text-sm font-medium">
          {labels.label}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-invalid={state?.error || undefined}
          aria-describedby={state?.error ? "password-error" : undefined}
          className="rounded-lg border border-border bg-bg px-3 py-2"
        />
        {state?.error && (
          <p id="password-error" role="alert" className="text-sm text-fg">
            {labels.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="mt-2 rounded-lg bg-accent px-4 py-2 font-medium text-accent-fg disabled:opacity-60"
        >
          {labels.submit}
        </button>
      </form>
    </div>
  );
}

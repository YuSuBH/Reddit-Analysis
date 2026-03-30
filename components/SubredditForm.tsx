"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

type SubredditFormProps = {
  initialValue?: string;
};

function normalizeInput(value: string): string {
  return value.trim().replace(/^r\//i, "").toLowerCase();
}

function validateInput(value: string): string | null {
  if (!value) {
    return "Please enter a subreddit name.";
  }

  if (!/^[A-Za-z0-9_]{3,21}$/.test(value)) {
    return "Use 3-21 characters: letters, numbers, or underscore.";
  }

  return null;
}

export default function SubredditForm({
  initialValue = "",
}: Readonly<SubredditFormProps>) {
  const router = useRouter();
  const [subreddit, setSubreddit] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const normalizedSubreddit = useMemo(
    () => normalizeInput(subreddit),
    [subreddit],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateInput(normalizedSubreddit);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    router.push(`/subreddit/${encodeURIComponent(normalizedSubreddit)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label
        htmlFor="subreddit"
        className="block text-sm font-medium text-zinc-800"
      >
        Subreddit name
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="subreddit"
          name="subreddit"
          type="text"
          placeholder="reactjs"
          value={subreddit}
          onChange={(event) => setSubreddit(event.target.value)}
          className="h-11 flex-1 rounded-xl border border-zinc-300 px-4 text-zinc-900 outline-none transition focus:border-zinc-700 focus:ring-2 focus:ring-zinc-200"
        />
        <button
          type="submit"
          className="h-11 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white transition hover:bg-zinc-700"
        >
          Analyze
        </button>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  );
}

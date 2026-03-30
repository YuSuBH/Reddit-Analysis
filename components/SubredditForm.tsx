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
        className="block text-sm font-semibold text-[#1a1a1b]"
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
          className="soft-ring h-11 flex-1 rounded-xl border border-[#c5cfd9] bg-white px-4 text-[#1a1a1b]"
        />
        <button
          type="submit"
          className="btn-primary h-11 rounded-xl px-5 text-sm font-semibold"
        >
          Analyze
        </button>
      </div>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
    </form>
  );
}

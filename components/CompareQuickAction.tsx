"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

type CompareQuickActionProps = {
  currentSubreddit: string;
};

function normalizeInput(value: string): string {
  return value.trim().replace(/^r\//i, "").toLowerCase();
}

function validateInput(value: string): string | null {
  if (!value) {
    return "Enter a subreddit to compare.";
  }

  if (!/^[A-Za-z0-9_]{3,21}$/.test(value)) {
    return "Use 3-21 characters: letters, numbers, or underscore.";
  }

  return null;
}

export default function CompareQuickAction({
  currentSubreddit,
}: Readonly<CompareQuickActionProps>) {
  const router = useRouter();
  const [compareWith, setCompareWith] = useState("");
  const [error, setError] = useState<string | null>(null);

  const normalizedCurrent = useMemo(
    () => normalizeInput(currentSubreddit),
    [currentSubreddit],
  );
  const normalizedTarget = useMemo(
    () => normalizeInput(compareWith),
    [compareWith],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateInput(normalizedTarget);
    if (validationError) {
      setError(validationError);
      return;
    }

    if (normalizedTarget === normalizedCurrent) {
      setError("Choose a different subreddit to compare.");
      return;
    }

    setError(null);
    router.push(
      `/compare/${encodeURIComponent(normalizedCurrent)}/${encodeURIComponent(normalizedTarget)}`,
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="motion-enter space-y-2 rounded-xl border border-[#cfe9ff] bg-[#f4faff] p-3"
    >
      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#0079d3]">
        Compare
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          placeholder="Compare with... (e.g. nextjs)"
          value={compareWith}
          onChange={(event) => setCompareWith(event.target.value)}
          className="soft-ring h-10 flex-1 rounded-lg border border-[#b7dcf7] bg-white px-3 text-sm text-[#1a1a1b]"
        />
        <button
          type="submit"
          className="btn-primary h-10 rounded-lg px-4 text-sm font-semibold"
        >
          Compare
        </button>
      </div>
      {error ? <p className="text-xs text-[#b42318]">{error}</p> : null}
    </form>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

type UserFormProps = {
  initialValue?: string;
};

function normalizeInput(value: string): string {
  return value.trim().replace(/^u\//i, "");
}

function validateInput(value: string): string | null {
  if (!value) {
    return "Please enter a Reddit username.";
  }

  if (!/^[A-Za-z0-9_-]{3,20}$/.test(value)) {
    return "Use 3-20 characters: letters, numbers, underscore, or hyphen.";
  }

  return null;
}

export default function UserForm({
  initialValue = "",
}: Readonly<UserFormProps>) {
  const router = useRouter();
  const [username, setUsername] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const normalizedUsername = useMemo(
    () => normalizeInput(username),
    [username],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateInput(normalizedUsername);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    router.push(`/user/${encodeURIComponent(normalizedUsername)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label
        htmlFor="username"
        className="block text-sm font-semibold text-[#1a1a1b]"
      >
        Reddit username
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="username"
          name="username"
          type="text"
          placeholder="spez"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="soft-ring h-11 flex-1 rounded-xl border border-[#c5cfd9] bg-white px-4 text-[#1a1a1b]"
        />
        <button
          type="submit"
          className="btn-primary h-11 rounded-xl px-5 text-sm font-semibold"
        >
          Analyze User
        </button>
      </div>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
    </form>
  );
}

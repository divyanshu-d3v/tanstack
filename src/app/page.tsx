"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function Home() {
  const [postId, setPostId] = useState(1);
  /** When false, TanStack Query never runs `queryFn` — no network until you opt in. */
  const [queryEnabled, setQueryEnabled] = useState(false);

  const { data, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getDummyData(postId),
    enabled: queryEnabled,
  });

  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">TanStack Query playground</h1>

      <p className="max-w-xl text-center text-sm text-zinc-600 dark:text-zinc-400">
        <code className="font-mono">useQuery</code> is called unconditionally every render
        (Rules of Hooks). Passing <code className="font-mono">enabled: false</code> skips{" "}
        <code className="font-mono">queryFn</code> until you turn it on — you cannot do{" "}
        <code className="font-mono">if (x) useQuery(...)</code> in React.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setQueryEnabled(true)}
          className="rounded-md bg-emerald-600 px-3 py-2 text-white cursor-pointer disabled:opacity-50"
          disabled={queryEnabled}
        >
          Enable fetch
        </button>
        <button
          type="button"
          onClick={() => setQueryEnabled(false)}
          className="rounded-md bg-amber-600 px-3 py-2 text-white cursor-pointer disabled:opacity-50"
          disabled={!queryEnabled}
        >
          Pause fetch
        </button>
        <button
          type="button"
          onClick={() => setPostId((n) => n + 1)}
          className="rounded-md bg-zinc-500 px-3 py-2 text-white cursor-pointer"
        >
          Next postId ({postId})
        </button>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-md bg-zinc-500 px-3 py-2 text-white cursor-pointer disabled:opacity-50"
          disabled={!queryEnabled}
        >
          Refetch same key
        </button>
      </div>

      <p className="text-sm text-zinc-500">
        API:{" "}
        <code className="rounded bg-zinc-200 px-1 font-mono text-xs dark:bg-zinc-800">
          comments?postId={postId}
        </code>{" "}
        — {queryEnabled ? "enabled" : "disabled (no request)"}
      </p>

      {!queryEnabled && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Open Network tab: nothing is sent until you click Enable fetch.
        </p>
      )}
      {queryEnabled && isFetching && (
        <p className="text-sm">Loading comments…</p>
      )}
      {isError && (
        <p className="text-sm text-red-600">
          {error instanceof Error ? error.message : "Request failed"}
        </p>
      )}
      {data && (
        <pre className="max-w-3xl w-full overflow-x-auto rounded-md bg-zinc-100 p-4 text-left text-sm font-mono whitespace-pre-wrap dark:bg-zinc-900">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </main>
  );
}

async function getDummyData(postId: number) {
  await new Promise((r) => setTimeout(r, 800));
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/comments?postId=${postId}`,
  );
  const list = await res.json();
  return { ...list.slice(0, 5) };
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

type Post = { userId: number; id: number; title: string; body: string };

export default function Home() {
  const [postId, setPostId] = useState(1);
  const [queryEnabled, setQueryEnabled] = useState(false);

  const postQuery = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
    enabled: queryEnabled,
  });

  const userId = postQuery.data?.userId;

  const userQuery = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId!),
    enabled:
      queryEnabled &&
      postQuery.isSuccess &&
      userId != null &&
      postQuery.data?.id === postId,
  });

  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">TanStack Query playground</h1>

      <p className="max-w-xl text-center text-sm text-zinc-600 dark:text-zinc-400">
        First request loads a post. The user request uses{" "}
        <code className="font-mono">post.userId</code> and only runs when{" "}
        <code className="font-mono">enabled</code> is true after the post succeeds — chained
        queries without breaking the Rules of Hooks.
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
          onClick={() => postQuery.refetch()}
          className="rounded-md bg-zinc-500 px-3 py-2 text-white cursor-pointer disabled:opacity-50"
          disabled={!queryEnabled}
        >
          Refetch post
        </button>
      </div>

      <p className="text-sm text-zinc-500">
        Chain:{" "}
        <code className="rounded bg-zinc-200 px-1 font-mono text-xs dark:bg-zinc-800">
          GET /posts/{postId}
        </code>{" "}
        →{" "}
        <code className="rounded bg-zinc-200 px-1 font-mono text-xs dark:bg-zinc-800">
          GET /users/{userId ?? "…"}
        </code>
        {queryEnabled ? "" : " (paused)"}
      </p>

      {!queryEnabled && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Nothing runs until you enable — then post first, then user.
        </p>
      )}

      <section className="w-full max-w-3xl space-y-2">
        <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          1. Post {queryEnabled && postQuery.isFetching && "(fetching…)"}
        </h2>
        {postQuery.isError && (
          <p className="text-sm text-red-600">
            {postQuery.error instanceof Error
              ? postQuery.error.message
              : "Post failed"}
          </p>
        )}
        {postQuery.data && (
          <pre className="max-h-64 w-full overflow-auto rounded-md bg-zinc-100 p-4 text-left text-sm font-mono whitespace-pre-wrap dark:bg-zinc-900">
            {JSON.stringify(postQuery.data, null, 2)}
          </pre>
        )}
      </section>

      <section className="w-full max-w-3xl space-y-2">
        <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          2. User (depends on post){" "}
          {queryEnabled &&
            postQuery.isSuccess &&
            userQuery.isFetching &&
            "(fetching…)"}
          {queryEnabled && !postQuery.isSuccess && (
            <span className="font-normal text-zinc-500">— waiting for post</span>
          )}
        </h2>
        {userQuery.isError && (
          <p className="text-sm text-red-600">
            {userQuery.error instanceof Error
              ? userQuery.error.message
              : "User failed"}
          </p>
        )}
        {userQuery.data && (
          <pre className="max-h-64 w-full overflow-auto rounded-md bg-zinc-100 p-4 text-left text-sm font-mono whitespace-pre-wrap dark:bg-zinc-900">
            {JSON.stringify(userQuery.data, null, 2)}
          </pre>
        )}
      </section>
    </main>
  );
}

async function fetchPost(id: number): Promise<Post> {
  await new Promise((r) => setTimeout(r, 400));
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );
  if (!res.ok) throw new Error(`Post ${id} failed`);
  return res.json();
}

async function fetchUser(id: number) {
  await new Promise((r) => setTimeout(r, 400));
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error(`User ${id} failed`);
  return res.json();
}

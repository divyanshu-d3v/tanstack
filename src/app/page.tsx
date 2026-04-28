export default function Home() {
  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">TanStack Query playground</h1>
      <p className="max-w-md text-center text-zinc-600 dark:text-zinc-400">
        Next.js is wired up. When you are ready, install{" "}
        <code className="rounded bg-zinc-200 px-1 py-0.5 text-sm dark:bg-zinc-800">
          @tanstack/react-query
        </code>{" "}
        and add a provider in the root layout.
      </p>
    </main>
  );
}

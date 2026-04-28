'use client'
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function Home() {
  const [id, setId] = useState(1)
  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["test", id],
    queryFn: () => getDummyData(id)
  });

  const handleIncrement = () => {
    setId((id: number) => id + 1)
  }

  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">TanStack Query playground</h1>
      <button onClick={handleIncrement} className="bg-gray-500 text-white p-2 rounded-md cursor-pointer">Increment ID</button>
      <button className="bg-gray-500 text-white p-2 rounded-md cursor-pointer" onClick={() => refetch()}>Fetch data</button>
      {isLoading && <p>Loading...</p>}
      {isFetching && <p>Fetching...</p>}
      {data && (
        <pre className="max-w-3xl w-full overflow-x-auto rounded-md bg-zinc-100 p-4 text-left text-sm font-mono whitespace-pre-wrap dark:bg-zinc-900">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </main>
  );
}

const getDummyData = async (id: number) => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  // const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  const res = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
  let data = await res.json()
  data = { ...data.slice(0, 5) }
  return data
}
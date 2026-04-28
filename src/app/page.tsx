'use client'
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["test"],
    queryFn: getDummyData
  });

  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">TanStack Query playground</h1>
      <button className="bg-gray-500 text-white p-2 rounded-md cursor-pointer">Fetch data</button>
      {isLoading && <p>Loading...</p>}
      {data && <p>{JSON.stringify(data,null,4)}</p>}
    </main>
  );
}

const getDummyData = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return await res.json()
}
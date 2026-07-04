"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    if (!search.trim()) return;

    router.push(`/books?search=${search}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto mb-10 flex max-w-xl"
    >
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 rounded-l-xl border px-5 py-3 outline-none focus:border-blue-500"
      />

      <button className="rounded-r-xl bg-blue-600 px-6 text-white hover:bg-blue-700">
        Search
      </button>
    </form>
  );
}

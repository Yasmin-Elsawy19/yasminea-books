"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = [
  "Fiction",
  "History",
  "Romance",
  "Fantasy",
  "Science",
  "Technology",
];

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const current = searchParams.get("search") || "fiction";

  return (
    <div className="mb-10 flex flex-wrap justify-center gap-4">
      {categories.map((category) => {
        const active =
          current.toLowerCase() === category.toLowerCase();

        return (
          <button
            key={category}
            onClick={() =>
              router.push(`/books?search=${category}`)
            }
            className={`rounded-full px-5 py-2 transition ${
              active
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-blue-100"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
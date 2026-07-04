"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
  currentPage: number;
}

export default function Pagination({
  currentPage,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search =
    searchParams.get("search") || "fiction";

  return (
    <div className="mt-12 flex items-center justify-center gap-4">
      <button
        disabled={currentPage === 1}
        onClick={() =>
          router.push(
            `/books?search=${search}&page=${currentPage - 1}`
          )
        }
        className="rounded-lg bg-gray-200 px-4 py-2 disabled:opacity-50"
      >
        Previous
      </button>

      <span className="font-semibold">
        Page {currentPage}
      </span>

      <button
        onClick={() =>
          router.push(
            `/books?search=${search}&page=${currentPage + 1}`
          )
        }
        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Next
      </button>
    </div>
  );
}
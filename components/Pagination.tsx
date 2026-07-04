"use client";

import { useRouter } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  query?: string;
}

export default function Pagination({
  currentPage,
  totalItems,
  query = "fiction",
}: PaginationProps) {
  const router = useRouter();

  const totalPages = Math.ceil(totalItems / 8);

  return (
    <div className="mt-12 flex items-center justify-center gap-4">

      <button
        disabled={currentPage === 1}
        onClick={() =>
          router.push(
            `/books?search=${query}&page=${currentPage - 1}`
          )
        }
        className="rounded-lg bg-gray-200 px-4 py-2 transition disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>

      <span className="font-semibold">
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage >= totalPages}
        onClick={() =>
          router.push(
            `/books?search=${query}&page=${currentPage + 1}`
          )
        }
        className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Next
      </button>

    </div>
  );
}
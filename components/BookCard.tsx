"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { useCart } from "@/app/context/CartContext";

interface BookCardProps {
  book: any;
}

export default function BookCard({ book }: BookCardProps) {
  const { addToCart } = useCart();

  const info = book.volumeInfo;

  const image =
    info.imageLinks?.large?.replace("http://", "https://") ||
    info.imageLinks?.medium?.replace("http://", "https://") ||
    info.imageLinks?.thumbnail?.replace("http://", "https://") ||
    "https://placehold.co/300x450?text=No+Cover";

  return (
    <div className="group flex h-[560px] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Image */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        {info.categories?.[0] && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow">
            {info.categories[0]}
          </span>
        )}

        <div className="flex h-[330px] items-center justify-center p-6">
          <Image
            src={image}
            alt={info.title}
            width={210}
            height={310}
            className="z-10 h-full w-auto rounded-lg object-contain transition duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="line-clamp-2 text-xl font-bold text-gray-900">
          {info.title}
        </h2>

        <p className="mt-2 line-clamp-1 text-sm text-gray-500">
          {info.authors?.join(", ") || "Unknown Author"}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            <span className="text-sm text-gray-700">
              {info.averageRating || "4.5"}
            </span>
          </div>

          <span className="text-sm text-gray-500">
            {info.pageCount || "--"} Pages
          </span>
        </div>

        <div className="mt-auto flex gap-3 pt-6">
          <Link
            href={`/books/${book.id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Eye size={18} />
            Details
          </Link>

          <button
            onClick={() => addToCart(book)}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-600 text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
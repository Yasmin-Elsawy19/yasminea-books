"use client";

import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

interface Props {
  book: any;
}

export default function BookActions({ book }: Props) {
  const router = useRouter();
  const { addToCart } = useCart();

  return (
    <div className="mt-10 flex gap-4">

      <button
        onClick={() => addToCart(book)}
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-white transition hover:bg-blue-700"
      >
        <ShoppingCart size={20} />
        Add to Cart
      </button>

      <button
        onClick={() => {
          addToCart(book);
          router.push("/cart");
        }}
        className="rounded-xl border border-gray-300 px-8 py-4 transition hover:bg-gray-100"
      >
        Buy Now
      </button>

    </div>
  );
}
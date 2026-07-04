"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";

export default function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <ShoppingBag
          size={90}
          className="text-blue-600"
        />

        <h1 className="mt-6 text-4xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="mt-3 text-gray-500">
          Add some amazing books to start reading.
        </p>

        <Link
          href="/books"
          className="mt-8 rounded-xl bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Browse Books
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-500">
            {totalItems} Books in your cart
          </p>
        </div>

        <button
          onClick={clearCart}
          className="rounded-xl bg-red-600 px-5 py-3 text-white transition hover:bg-red-700"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

        {/* Books */}

        <div className="space-y-6">

          {cart.map((book) => {

            const image =
              book.volumeInfo.imageLinks?.large?.replace(
                "http://",
                "https://"
              ) ||
              book.volumeInfo.imageLinks?.medium?.replace(
                "http://",
                "https://"
              ) ||
              book.volumeInfo.imageLinks?.thumbnail?.replace(
                "http://",
                "https://"
              ) ||
              "https://placehold.co/200x300?text=Book";

            return (

              <div
                key={book.id}
                className="flex flex-col gap-6 rounded-3xl border bg-white p-5 shadow-sm transition hover:shadow-lg sm:flex-row"
              >

                <Image
                  src={image}
                  alt={book.volumeInfo.title}
                  width={130}
                  height={180}
                  className="rounded-xl object-cover"
                />

                <div className="flex flex-1 flex-col">

                  <h2 className="text-2xl font-bold">
                    {book.volumeInfo.title}
                  </h2>

                  <p className="mt-2 text-gray-500">
                    {book.volumeInfo.authors?.join(", ") ||
                      "Unknown Author"}
                  </p>

                  <p className="mt-4 text-lg font-semibold text-blue-600">
                    ${book.price}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">

                    <div className="flex items-center gap-3">

                      <button
                        onClick={() =>
                          decreaseQuantity(book.id)
                        }
                        className="rounded-lg border p-2 hover:bg-gray-100"
                      >
                        <Minus size={18} />
                      </button>

                      <span className="w-8 text-center font-bold">
                        {book.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(book.id)
                        }
                        className="rounded-lg border p-2 hover:bg-gray-100"
                      >
                        <Plus size={18} />
                      </button>

                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(book.id)
                      }
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />

                      Remove
                    </button>

                  </div>

                </div>

              </div>

            );
          })}

        </div>

        {/* Summary */}

        <div className="sticky top-24 h-fit rounded-3xl border bg-white p-7 shadow-lg">

          <h2 className="text-2xl font-bold">
            Order Summary
          </h2>

          <div className="mt-8 space-y-5">

            <div className="flex justify-between">

              <span className="text-gray-600">
                Books
              </span>

              <span>{totalItems}</span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-600">
                Shipping
              </span>

              <span>Free</span>

            </div>

            <div className="border-t pt-5">

              <div className="flex justify-between text-xl font-bold">

                <span>Total</span>

                <span className="text-blue-600">
                  ${totalPrice}
                </span>

              </div>

            </div>

          </div>

          <button
            className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Checkout
          </button>

          <Link
            href="/books"
            className="mt-4 block text-center font-medium text-blue-600 hover:underline"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  );
}
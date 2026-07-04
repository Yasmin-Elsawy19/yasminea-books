"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  BookOpen,
  ShoppingCart,
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">

        {/* Logo */}

        <Link
          href="/"
          className="text-2xl font-extrabold sm:text-3xl"
        >
          <span className="text-indigo-600">
            Yasminea
          </span>
          <span className="text-gray-900">
            Books
          </span>
        </Link>

        {/* Desktop Nav */}

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-medium text-gray-600 transition hover:text-indigo-600"
          >
            Home
          </Link>

          <Link
            href="/books"
            className="font-medium text-gray-600 transition hover:text-indigo-600"
          >
            Books
          </Link>

          <Link
            href="/about"
            className="font-medium text-gray-600 transition hover:text-indigo-600"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="font-medium text-gray-600 transition hover:text-indigo-600"
          >
            Contact
          </Link>
        </nav>

        {/* Right */}

        <div className="flex items-center gap-3">

          {/* Explore */}

          <Link
            href="/books"
            className="hidden items-center gap-2 rounded-full bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700 lg:flex"
          >
            <BookOpen size={18} />
            Explore
          </Link>

          {/* Cart */}

          <Link
            href="/cart"
            className="relative rounded-full p-2 transition hover:bg-gray-100"
          >
            <ShoppingCart size={24} />

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
          >
            {isOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}

      {isOpen && (
        <div className="border-t bg-white md:hidden">

          <nav className="flex flex-col p-5">

            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-gray-100"
            >
              Home
            </Link>

            <Link
              href="/books"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-gray-100"
            >
              Books
            </Link>

            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-gray-100"
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-gray-100"
            >
              Contact
            </Link>

            <Link
              href="/books"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-medium text-white"
            >
              <BookOpen size={18} />
              Explore Books
            </Link>

          </nav>

        </div>
      )}
    </header>
  );
}
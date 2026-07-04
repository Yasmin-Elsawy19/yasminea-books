import Image from "next/image";
import Link from "next/link";

import FadeUp from "@/components/FadeUp";
import SlideIn from "@/components/SlideIn";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center gap-16 px-6 py-16 lg:flex-row">

        {/* Left */}

        <div className="max-w-2xl text-center lg:text-left">

          <FadeUp>
            <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
              📚 Welcome to Yasminea Books
            </span>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Discover Your Next{" "}
              <span className="text-blue-600">
                Favorite Book
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Explore thousands of books across every genre.
              Discover bestselling novels, programming books,
              history, science, and timeless classics.
            </p>
          </FadeUp>

          <FadeUp delay={0.45}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">

              <Link
                href="/books"
                className="rounded-xl bg-blue-600 px-8 py-4 text-center font-semibold text-white transition duration-300 hover:scale-105 hover:bg-blue-700"
              >
                Browse Books
              </Link>

              <Link
                href="/about"
                className="rounded-xl border border-gray-300 bg-white px-8 py-4 text-center font-semibold transition duration-300 hover:scale-105 hover:bg-gray-100"
              >
                Learn More
              </Link>

            </div>
          </FadeUp>

        </div>

        {/* Right */}

        <SlideIn direction="right" delay={0.6}>

          <div className="relative flex items-center justify-center">

            {/* Glow */}

            <div className="absolute h-[420px] w-[420px] rounded-full bg-blue-400/30 blur-[120px]" />

            <Image
              src="/hero.jpg"
              alt="Books"
              width={560}
              height={560}
              priority
              className="relative z-10 w-full max-w-[520px] rounded-[32px] border-8 border-white object-cover shadow-2xl transition duration-500 hover:scale-105"
            />

          </div>

        </SlideIn>

      </div>
    </section>
  );
}
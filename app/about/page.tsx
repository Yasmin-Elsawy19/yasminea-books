import Link from "next/link";
import FadeUp from "@/components/FadeUp";
import SlideIn from "@/components/SlideIn";
import Image from "next/image";

export default function AboutSection() {
  return (
    <> 
    <section className="bg-gray-50 py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 lg:flex-row">
        {/* Image */}
        <div className="flex-1">
          <SlideIn direction="left">
            <Image
  src="/about.jpg"
  alt="About Yasminea Books"
  width={500}
  height={500}
  className="h-120 w-full rounded-3xl object-cover shadow-xl"
/>
          </SlideIn>
        </div>

        {/* Content */}
        <div className="flex-1">
          <FadeUp>
            <h2 className="text-4xl font-bold">
              About Yasminea Books
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Yasminea Books is your gateway to discovering inspiring books
              from every genre. Whether you love novels, history,
              self-development, or science, you'll always find something worth
              reading.
            </p>
          </FadeUp>

          <FadeUp delay={0.4}>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-xl bg-blue-600 px-7 py-3 text-white transition hover:bg-blue-700"
            >
              Learn More
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>


    <section className="mx-auto max-w-7xl px-6 py-20">
  <FadeUp>
    <h2 className="text-center text-4xl font-bold">
      Our Story
    </h2>
  </FadeUp>

  <FadeUp delay={0.2}>
    <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-9 text-gray-600">
      Yasminea Books was created with one mission:
      to make discovering books simple, enjoyable,
      and inspiring. Whether you are looking for a
      timeless classic or your next favorite novel,
      we believe every book opens a new world.
    </p>
  </FadeUp>
</section>

<section className="bg-gray-50 py-20">
  <div className="mx-auto max-w-7xl px-6">
    <FadeUp>
      <h2 className="mb-12 text-center text-4xl font-bold">
        Our Mission
      </h2>
    </FadeUp>

    <div className="grid gap-8 md:grid-cols-3">
      <FadeUp delay={0.2}>
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="text-5xl">📚</div>

          <h3 className="mt-5 text-2xl font-bold">
            Huge Collection
          </h3>

          <p className="mt-4 text-gray-600">
            Explore thousands of books.
          </p>
        </div>
      </FadeUp>

      <FadeUp delay={0.4}>
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="text-5xl">🔍</div>

          <h3 className="mt-5 text-2xl font-bold">
            Easy Search
          </h3>

          <p className="mt-4 text-gray-600">
            Find your favorite books in seconds.
          </p>
        </div>
      </FadeUp>

      <FadeUp delay={0.6}>
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="text-5xl">❤️</div>

          <h3 className="mt-5 text-2xl font-bold">
            Reading Community
          </h3>

          <p className="mt-4 text-gray-600">
            Bringing readers and books together.
          </p>
        </div>
      </FadeUp>
    </div>
  </div>
</section>

<section className="mx-auto max-w-7xl px-6 py-20">
  <FadeUp>
    <h2 className="mb-12 text-center text-4xl font-bold">
      Browse Categories
    </h2>
  </FadeUp>

  <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
    {[
      { icon: "📖", name: "Fiction" },
      { icon: "❤️", name: "Romance" },
      { icon: "🧙", name: "Fantasy" },
      { icon: "🚀", name: "Sci-Fi" },
      { icon: "📜", name: "History" },
      { icon: "💻", name: "Technology" },
    ].map((category, index) => (
      <FadeUp key={category.name} delay={index * 0.1}>
        <div className="cursor-pointer rounded-2xl bg-white p-6 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:bg-blue-600 hover:text-white hover:shadow-xl">
          <div className="text-5xl">{category.icon}</div>

          <h3 className="mt-4 text-lg font-semibold">
            {category.name}
          </h3>
        </div>
      </FadeUp>
    ))}
  </div>
</section>

<section className="bg-blue-600 py-20 text-white">
  <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 text-center md:grid-cols-4">

    <div>
      <h2 className="text-5xl font-bold">10K+</h2>
      <p className="mt-3">Books</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold">500+</h2>
      <p className="mt-3">Authors</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold">50+</h2>
      <p className="mt-3">Categories</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold">100K+</h2>
      <p className="mt-3">Readers</p>
    </div>

  </div>
</section>

<section className="mx-auto max-w-4xl px-6 py-20">
  <FadeUp>
    <div className="rounded-3xl bg-gray-100 p-12 text-center shadow-md">
      <h2 className="text-3xl italic font-medium text-gray-700">
        "A room without books is like a body without a soul."
      </h2>

      <p className="mt-6 text-gray-500">
        — Marcus Tullius Cicero
      </p>
    </div>
  </FadeUp>
</section>
 

<section className="bg-gray-900 py-20 text-white">
  <div className="mx-auto max-w-4xl px-6 text-center">

    <FadeUp>
      <h2 className="text-5xl font-bold">
        Ready to Find Your Next Favorite Book?
      </h2>
    </FadeUp>

    <FadeUp delay={0.2}>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
        Explore our growing collection of books and discover stories
        that inspire, educate, and entertain.
      </p>
    </FadeUp>

    <FadeUp delay={0.4}>
      <Link
        href="/books"
        className="mt-10 inline-block rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold transition duration-300 hover:bg-blue-700"
      >
        Browse Books
      </Link>
    </FadeUp>

  </div>
</section>
    </>
  );
}
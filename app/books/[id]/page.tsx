import { getBook, getBooks } from "@/lib/books";
import FadeUp from "@/components/FadeUp";
import SlideIn from "@/components/SlideIn";
import BookDescription from "@/components/BookDescription";
import Image from "next/image";
import {
  Star,
  BookOpen,
  Calendar,
  Building2,
  Languages,
  FileText,
} from "lucide-react";
import BookActions from "@/components/BookActions";
import BookCard from "@/components/BookCard";

interface BookDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BookDetails({
  params,
}: BookDetailsProps) {
  const { id } = await params;

  const book = await getBook(id);

  const info = book.volumeInfo;

  const image =
    info.imageLinks?.extraLarge?.replace("http://", "https://") ||
    info.imageLinks?.large?.replace("http://", "https://") ||
    info.imageLinks?.medium?.replace("http://", "https://") ||
    info.imageLinks?.thumbnail?.replace("http://", "https://") ||
    "/covers/default-book.jpg";

  const category = info.categories?.[0] || "Books";

  const { books: relatedBooks } = await getBooks(category);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:py-16">

  <div className="grid items-start gap-12 lg:grid-cols-2">

    {/* Left */}

    <SlideIn direction="left">

      <div className="mx-auto w-full max-w-[380px] lg:sticky lg:top-28">

        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">

          <div className="flex h-[460px] items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 p-8">

            <Image
              src={image}
              alt={info.title}
              width={260}
              height={390}
              className="h-[390px] w-auto rounded-2xl object-contain transition duration-500 hover:scale-105"
            />

          </div>

          <div className="space-y-5 p-6">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2 text-gray-500">
                <Star
                  size={18}
                  fill="currentColor"
                  className="text-yellow-500"
                />
                <span>Rating</span>
              </div>

              <span className="font-semibold">
                {info.averageRating || "4.5"}
              </span>

            </div>

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2 text-gray-500">
                <BookOpen size={18} />
                <span>Pages</span>
              </div>

              <span className="font-semibold">
                {info.pageCount || "--"}
              </span>

            </div>

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2 text-gray-500">
                <Calendar size={18} />
                <span>Published</span>
              </div>

              <span className="font-semibold">
                {info.publishedDate || "--"}
              </span>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-gray-500">
                Category
              </span>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {category}
              </span>

            </div>

          </div>

        </div>

      </div>

    </SlideIn>

    {/* Right */}

    <div>

      <FadeUp>
        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          {category}
        </span>
      </FadeUp>

      <FadeUp delay={0.1}>
        <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {info.title}
        </h1>
      </FadeUp>

      <FadeUp delay={0.2}>
        <h2 className="mt-4 text-lg text-gray-500 sm:text-xl">
          {info.authors?.join(", ") || "Unknown Author"}
        </h2>
      </FadeUp>

      <FadeUp delay={0.3}>
        <div className="mt-8 grid grid-cols-2 gap-5 sm:flex sm:flex-wrap sm:gap-8">

          <div className="flex items-center gap-2">
            <Star
              size={18}
              fill="currentColor"
              className="text-yellow-500"
            />
            {info.averageRating || "4.5"}
          </div>

          <div className="flex items-center gap-2">
            <BookOpen size={18} />
            {info.pageCount || "--"} Pages
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={18} />
            {info.publishedDate || "--"}
          </div>

        </div>
      </FadeUp>
  
  <FadeUp delay={0.4}>
  <BookDescription
    description={info.description || ""}
  />
</FadeUp>

      <FadeUp delay={0.5}>
        <BookActions book={book} />
      </FadeUp>

      <FadeUp delay={0.6}>

        <div className="mt-12 rounded-3xl border border-gray-200 bg-gray-50 p-8">

          <h3 className="mb-6 text-2xl font-bold">
            Book Information
          </h3>

           <div className="grid gap-6 sm:grid-cols-2">

  <div className="flex items-center gap-3">
    <Building2
      size={20}
      className="text-blue-600"
    />

    <div>
      <p className="text-sm text-gray-500">
        Publisher
      </p>

      <p className="font-semibold">
        {info.publisher || "Not Available"}
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3">
    <Languages
      size={20}
      className="text-blue-600"
    />

    <div>
      <p className="text-sm text-gray-500">
        Language
      </p>

      <p className="font-semibold uppercase">
        {info.language || "--"}
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3">
    <BookOpen
      size={20}
      className="text-blue-600"
    />

    <div>
      <p className="text-sm text-gray-500">
        Pages
      </p>

      <p className="font-semibold">
        {info.pageCount || "--"}
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3">
    <Calendar
      size={20}
      className="text-blue-600"
    />

    <div>
      <p className="text-sm text-gray-500">
        Published
      </p>

      <p className="font-semibold">
        {info.publishedDate || "--"}
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3">
    <FileText
      size={20}
      className="text-blue-600"
    />

    <div>
      <p className="text-sm text-gray-500">
        Print Type
      </p>

      <p className="font-semibold">
        {info.printType || "--"}
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3">
    <Star
      size={20}
      fill="currentColor"
      className="text-yellow-500"
    />

    <div>
      <p className="text-sm text-gray-500">
        Rating
      </p>

      <p className="font-semibold">
        {info.averageRating || "4.5"}
      </p>
    </div>
  </div>

</div>

          {info.previewLink && (
            <a
              href={info.previewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Read Preview
            </a>
          )}

        </div>

      </FadeUp>

    </div>

  </div>


            {/* Related Books */}

      <section className="mt-24">

        <FadeUp>
          <div className="mb-12 text-center">

            <h2 className="text-3xl font-bold sm:text-4xl">
              Related Books
            </h2>

            <p className="mt-3 text-gray-600">
              You may also like these books.
            </p>

          </div>
        </FadeUp>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {relatedBooks
            .filter((b) => b.id !== book.id)
            .slice(0, 4)
            .map((related, index) => (
              <FadeUp
                key={related.id}
                delay={index * 0.1}
              >
                <BookCard book={related} />
              </FadeUp>
            ))}

        </div>

      </section>

    </section>
    
  );
}
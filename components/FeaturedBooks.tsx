import BookCard from "./BookCard";
import FadeUp from "./FadeUp";

interface FeaturedBooksProps {
  books: any[];
}

export default function FeaturedBooks({
  books,
}: FeaturedBooksProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <FadeUp>
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            Featured Books
          </h2>

          <p className="mt-4 text-gray-600">
            Discover some of our most popular books.
          </p>
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((book, index) => (
          <FadeUp
            key={book.id}
            delay={index * 0.1}
          >
            <BookCard book={book} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
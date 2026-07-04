import BookCard from "@/components/BookCard";
import FadeUp from "@/components/FadeUp";

interface BookSectionProps {
  title: string;
  books: any[];
}

export default function BookSection({
  title,
  books,
}: BookSectionProps) {
  return (
    <section className="mb-20">

      <FadeUp>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {title}
          </h2>

          <div className="h-1 w-20 rounded-full bg-blue-600" />
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {books.map((book, index) => (
          <FadeUp
            key={book.id}
            delay={index * 0.08}
          >
            <BookCard book={book} />
          </FadeUp>
        ))}

      </div>

    </section>
  );
}
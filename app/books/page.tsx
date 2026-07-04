import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import Pagination from "@/components/Pagination";
import { getBooks } from "@/lib/books";
import BookSection from "@/components/BookSection";

 interface BooksPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
}

export default async function BooksPage({
  searchParams,
}: BooksPageProps) {
  const { search, page } = await searchParams;

const currentSearch = search || "best seller";
  const currentPage = Number(page) || 1;

  const { books, totalItems } = await getBooks(
  currentSearch,
  currentPage
);
 

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="mb-10 text-center text-5xl font-bold">
         Yasminea Books
      </h1>

      <SearchBar />

      <CategoryFilter />

       <BookSection
  title={currentSearch}
  books={books}
/>

      <Pagination
        currentPage={currentPage}
        totalItems={totalItems}
        query={search}
      />
    </div>
  );
}
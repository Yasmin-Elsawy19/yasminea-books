import Hero from "@/components/Hero";
import FeaturedBooks from "@/components/FeaturedBooks";
import AboutSection from "./about/page";
import { getBooks } from "@/lib/books";

 const FEATURED_QUERIES = [
  { query: "Atomic Habits", fallbackTitle: "Atomic Habits", fallbackAuthor: "James Clear" },
  { query: "Clean Code", fallbackTitle: "Clean Code", fallbackAuthor: "Robert C. Martin" },
  { query: "The Hobbit", fallbackTitle: "The Hobbit", fallbackAuthor: "J.R.R. Tolkien" },
  { query: "Harry Potter", fallbackTitle: "Harry Potter", fallbackAuthor: "J.K. Rowling" },
  { query: "The Psychology of Money", fallbackTitle: "The Psychology of Money", fallbackAuthor: "Morgan Housel" },
  { query: "Deep Work", fallbackTitle: "Deep Work", fallbackAuthor: "Cal Newport" },
  { query: "Rich Dad Poor Dad", fallbackTitle: "Rich Dad Poor Dad", fallbackAuthor: "Robert T. Kiyosaki" },
  { query: "The Alchemist", fallbackTitle: "The Alchemist", fallbackAuthor: "Paulo Coelho" },
];

export default async function Home() {
  const results = await Promise.allSettled(
    FEATURED_QUERIES.map((item) => getBooks(item.query))
  );

  const books = results.map((result, index) => {
    const item = FEATURED_QUERIES[index];

     if (result.status === "rejected" || !result.value.books[0]) {
      if (result.status === "rejected") {
        console.log(`FAILED to fetch "${item.query}":`, result.reason);
      } else {
        console.log(`EMPTY result for "${item.query}"`);
      }

      return {
        id: `fallback-${index}`,
        volumeInfo: {
          title: item.fallbackTitle,
          authors: [item.fallbackAuthor],
          imageLinks: null,   
        },
        isFallback: true,
      };
    }

    return result.value.books[0];
  });

  return (
    <>
      <Hero />
      <FeaturedBooks books={books} />
      <AboutSection />
    </>
  );
}
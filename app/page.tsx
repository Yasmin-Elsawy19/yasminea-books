import Hero from "@/components/Hero";
import FeaturedBooks from "@/components/FeaturedBooks";
 import AboutSection from "./about/page";
import { getBooks } from "@/lib/books";

export default async function Home() {
  const [
    atomic,
    cleanCode,
    hobbit,
    harry,
    psychology,
    deepWork,
    richDad,
    alchemist,
  ] = await Promise.all([
    getBooks("Atomic Habits"),
    getBooks("Clean Code"),
    getBooks("The Hobbit"),
    getBooks("Harry Potter"),
    getBooks("The Psychology of Money"),
    getBooks("Deep Work"),
    getBooks("Rich Dad Poor Dad"),
    getBooks("The Alchemist"),
  ]);

  const books = [
    atomic.books[0],
    cleanCode.books[0],
    hobbit.books[0],
    harry.books[0],
    psychology.books[0],
    deepWork.books[0],
    richDad.books[0],
    alchemist.books[0],
  ].filter(Boolean);

  return (
    <>
      <Hero />
      <FeaturedBooks books={books} />
      <AboutSection />
    </>
  );
}
const API_KEY = process.env.GOOGLE_BOOKS_API_KEY;

interface GetBooksResponse {
  books: any[];
  totalItems: number;
}

export async function getBooks(
  query: string,
  page: number = 1
): Promise<GetBooksResponse> {
  const startIndex = (page - 1) * 8;

  const res = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
      query
    )}&maxResults=8&startIndex=${startIndex}&key=${API_KEY}`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await res.json();

  const books = (data.items || []).filter(
    (book: any) =>
      book.volumeInfo?.title &&
      book.volumeInfo?.imageLinks?.thumbnail
  );

  return {
    books,
    totalItems: data.totalItems || 0,
  };
}

export async function getBook(id: string) {
  const res = await fetch(
    `https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch book");
  }

  return res.json();
}
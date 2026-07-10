const API_KEY = process.env.GOOGLE_BOOKS_API_KEY;

interface GetBooksResponse {
  books: any[];
  totalItems: number;
}

// بتحاول تعمل fetch، ولو فشل بسبب مشكلة مؤقتة (503/429) بتعيد المحاولة
async function fetchWithRetry(url: string, retries = 2, delayMs = 500): Promise<Response> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, { next: { revalidate: 3600 } });

    if (res.ok) return res;

    // لو الخطأ مؤقت (503 أو 429) ولسه فيه محاولات، استني شوية وحاول تاني
    if ((res.status === 503 || res.status === 429) && attempt < retries) {
      await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
      continue;
    }

    return res; // فشل نهائي أو خطأ مش مؤقت
  }
  // ماينفعش يوصل هنا فعليًا، بس TypeScript محتاج return
  return fetch(url);
}

export async function getBooks(
  query: string,
  page: number = 1
): Promise<GetBooksResponse> {
  const startIndex = (page - 1) * 8;

  console.log("API KEY EXISTS:", !!API_KEY);

  try {
    const res = await fetchWithRetry(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
        query
      )}&maxResults=8&startIndex=${startIndex}&key=${API_KEY}`
    );

    if (!res.ok) {
      console.log("STATUS:", res.status);
      console.log("STATUS TEXT:", res.statusText);
      console.log("BODY:", await res.text());

      // بدل ما نعمل throw ونوقف الـ build، نرجع نتيجة فاضية
      return { books: [], totalItems: 0 };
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
  } catch (err) {
    console.log("FETCH ERROR:", err);
    return { books: [], totalItems: 0 };
  }
}

export async function getBook(id: string) {
  console.log("API KEY EXISTS:", !!API_KEY);

  try {
    const res = await fetchWithRetry(
      `https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`
    );

    if (!res.ok) {
      console.log("STATUS:", res.status);
      console.log("STATUS TEXT:", res.statusText);
      console.log("BODY:", await res.text());

      return null; // بدل throw
    }

    return res.json();
  } catch (err) {
    console.log("FETCH ERROR:", err);
    return null;
  }
}
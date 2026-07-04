import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold text-blue-400">
            Yasminea Books
          </h2>

          <p className="mt-4 text-gray-300">
            Discover thousands of books and enjoy reading anytime,
            anywhere.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="mb-4 text-xl font-semibold">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <Link href="/">Home</Link>
            </li>

            <li>
              <Link href="/books">Books</Link>
            </li>

            <li>
              <Link href="/about">About</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-xl font-semibold">
            Contact
          </h3>

          <p>Email: hello@yasminea.com</p>

          <p className="mt-2">
            Made with ❤️ using Next.js
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Yasminea Books. All rights reserved.
      </div>
    </footer>
  );
}
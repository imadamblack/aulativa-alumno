import Link from "next/link";
import { getAllBooksMeta, BookMeta } from "../lib/books";

export default function Home({ books }: { books: BookMeta[] }) {
  return (
    <main style={{ padding: 24 }}>
      <h1>Libros</h1>
      <ul>
        {books.map((b) => (
          <li key={b.slug}>
            <Link href={`/books/${b.slug}`}>
              {b.title ?? b.slug}
            </Link>
            {b.author ? ` — ${b.author}` : null}
          </li>
        ))}
      </ul>
    </main>
  );
}

export async function getStaticProps() {
  const books = getAllBooksMeta();
  return { props: { books } };
}
import Link from "next/link";
import { getAllBooksMeta, getBookBySlug } from "../../lib/books";

export default function BookPage({ book }: any) {
  const units = book?.meta?.units ?? {};

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <p>
        <Link href="/">← Volver</Link>
      </p>

      <h1>{book.meta.title ?? book.slug}</h1>
      <p>{book.meta.subtitle ?? ""}</p>

      <hr />

      {Object.entries(units).map(([unitKey, unit]: any) => (
        <section key={unitKey} style={{ marginTop: 24 }}>
          <h2>{unit.title ?? unitKey}</h2>

          {unit.lessons &&
            Object.entries(unit.lessons).map(([lessonKey, lesson]: any) => (
              <div key={lessonKey} style={{ marginTop: 16 }}>
                <h3 style={{ marginBottom: 8 }}>{lesson.title ?? lessonKey}</h3>

                <ul>
                  {lesson.items &&
                    Object.entries(lesson.items).map(([itemKey, item]: any) => (
                      <li key={itemKey}>
                        {item.type === "link" ? (
                          <a href={item.link} target="_blank" rel="noreferrer">
                            {item.description ?? item.link}
                          </a>
                        ) : item.type === "file" ? (
                          <a href={item.link}>{item.description ?? item.link}</a>
                        ) : (
                          <span>{item.description ?? "Item"}</span>
                        )}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </section>
      ))}
    </main>
  );
}

export async function getStaticPaths() {
  const books = getAllBooksMeta();
  return {
    paths: books.map((b) => ({ params: { slug: b.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }: any) {
  const book = getBookBySlug(params.slug);
  return { props: { book } };
}
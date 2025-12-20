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
                        {(() => {
                          const type = String(item?.type ?? "").trim().toLowerCase();
                          const href = String(item?.link ?? "").trim();
                          const text = item?.description ?? href ?? "Item";

                          if (!href) return <span>{text}</span>;

                          const isExternal = href.startsWith("http://") || href.startsWith("https://");

                          return (
                            <a
                              href={href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noreferrer" : undefined}
                            >
                              {text}
                            </a>
                          );
                        })()}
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
import Link from "next/link";
import Header from "../../components/Header";
import { getAllBooksMeta, getBookBySlug } from "../../lib/books";

export default function BookPage({ book }: any) {
  const units = book?.meta?.units ?? {};

  return (
    <>
      {/* Top navigation (same as PHP) */}
      <Header />
      
      {book?.meta?.img ? (
        <div
          style={{
            height: 110,
            borderRadius: 14,
            margin: "18px auto 0",
            maxWidth: 1200,
            backgroundImage: `url(/assets/images/${book.meta.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ) : null}

      {/* Main content container */}
      <div className="doc_container">
        <Link href="/">← Back</Link>

        <h1>{book.meta.title}</h1>
        <p>{book.meta.subtitle}</p>

        <hr />

        <div className="doc_content">
          {Object.entries(units).map(([unitKey, unit]: any, index) => {
            const unitId = `unit-${index + 1}`;

            return (
              <div key={unitKey}>
                {/* Accordion button */}
                <button
                  className="accordion_btn"
                  onClick={() => {
                    const el = document.getElementById(unitId);
                    el?.classList.toggle("show");
                  }}
                >
                  <h3>{unit.title}</h3>
                </button>

                <hr />

                {/* Accordion content */}
                <div id={unitId} className="hidden">
                  {unit.lessons &&
                    Object.entries(unit.lessons).map(
                      ([lessonKey, lesson]: any, lessonIndex) => (
                        <div
                          key={lessonKey}
                          className={`lesson_container bg_l-${lessonIndex + 1}`}
                        >
                          <h4>{lesson.title}</h4>

                          {lesson.items &&
                            Object.entries(lesson.items).map(
                              ([itemKey, item]: any) => (
                                <div key={itemKey}>
                                  <p>{item.description}</p>

                                  <a
                                    className="button button_link"
                                    href={item.link}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Enlace
                                  </a>
                                </div>
                              )
                            )}
                        </div>
                      )
                    )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

/* Static generation */

export async function getStaticPaths() {
  const books = getAllBooksMeta();

  return {
    paths: books.map((b) => ({
      params: { slug: b.slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }: any) {
  const book = getBookBySlug(params.slug);

  return {
    props: { book },
  };
}

import Link from "next/link";
import { useState } from "react";
import { getAllBooksMeta, getBookBySlug } from "../../lib/books";

export default function BookPage({ book }: any) {
  const units = book?.meta?.units ?? {};

  // Open Unit 1 by default
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});

  const toggleUnit = (unitId: string) => {
    setOpenUnits((prev) => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  return (
    <>
      {/* Top bar (PHP style) */}
      <div className="nav_desk">
        <a href="/" className="logo">
          <img src="/assets/images/Logo-CampusAlumno.svg" alt="Aulativa Alumnos" />
          <h1>Alumno</h1>
        </a>
      </div>


      <div className="doc_container">
        {/* Banner (only once) */}
        {book?.meta?.img ? (
            <div
                className="book_banner"
                style={{
                  backgroundImage: `url(/assets/images/${book.meta.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center 0%",
                  position: 'relative'
                }}
            >
              <div style={{position: 'absolute', top: '0.5rem', left: '0.5rem'}}>
                <Link href="/" className="button">← Regresar</Link>
              </div>
              <div className="book_banner_text">
                <h2 style={{fontSize: '2rem', fontWeight: '800', color: 'white'}}>{book.meta.title}</h2>
                <p style={{color: 'white'}}>{book.meta.subtitle}</p>
              </div>
            </div>
        ) : null}

        {/* Units */}
        <div className="doc_content">
        {Object.entries(units).map(([unitKey, unit]: any, unitIndex) => {
            const unitId = `unit-${unitIndex + 1}`;
            const isOpen = !!openUnits[unitId];

            return (
              <div key={unitKey}>
                <button
                  type="button"
                  className="accordion_btn"
                  aria-expanded={isOpen ? "true" : "false"}
                  onClick={() => toggleUnit(unitId)}
                >
                  <h3 style={{fontWeight: '600'}}>{unit.title ?? `Unidad ${unitIndex + 1}`}</h3>
                </button>

                <hr />

                <div className={`hidden${isOpen ? " show" : ""}`}>
                  {unit.lessons &&
                    Object.entries(unit.lessons).map(([lessonKey, lesson]: any, i: number) => {
                      // bg_l-1, bg_l-2... based on lesson key l-1, l-2...
                      const m = String(lessonKey).match(/\d+/);
                      const bgClass = m ? `bg_l-${m[0]}` : "";

                      return (
                        <div
                          key={lessonKey}
                          className={`lesson_container ${bgClass}`.trim()}
                          style={{boxShadow: '0px 2px 4px rgba(0,0,0,.1)'}}
                        >
                          <h4 style={{fontSize: '1.1rem', fontWeight: 600, color: '#6a3b6d'}}>{i+1}. {lesson.title ?? lessonKey}</h4>

                          {lesson.items &&
                            Object.entries(lesson.items).map(([itemKey, item]: any) => {
                              const desc = String(item?.description ?? "").trim();
                              const href = String(item?.link ?? "").trim();

                              return (
                                <div key={itemKey}>
                                  {desc ? <p>{desc}</p> : null}
                                  {href ? (
                                    <a
                                      className="button button_link"
                                      href={href}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Enlace
                                    </a>
                                  ) : null}
                                </div>
                              );
                            })}
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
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
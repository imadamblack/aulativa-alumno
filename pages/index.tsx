import Link from "next/link";
import {getAllBooksMeta, BookMeta} from "../lib/books";

// ✅ AJUSTA ESTA RUTA una sola vez según dónde estén tus imágenes dentro de public/assets
const COVER_BASE = "/assets/images";
// Ejemplos:
// const COVER_BASE = "/assets/books";
// const COVER_BASE = "/assets/img";
// const COVER_BASE = "/assets/build/images";

export default function Home({books}: { books: BookMeta[] }) {
    return (
        <div>
            <header style={{background: "#6a3b6d"}}>
                <div className="nav_desk">
                    <a href="/" className="logo"
                       style={{display: "flex", alignItems: "center", gap: 8, padding: "10px 16px"}}>
                        <img
                            src="/assets/images/Logo-CampusAlumno.svg"
                            alt="Aulativa Alumnos"
                            style={{height: 24, display: "block"}}
                        />
                        <h1 style={{margin: 0, color: "white", fontSize: 20, fontWeight: 500}}>
                            Alumno
                        </h1>
                    </a>
                </div>
            </header>

            <main style={{padding: 24}}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
                        gap: 24,
                        alignItems: "start",
                    }}
                >
                    {books.map((b) => (
                        <Link
                            key={b.slug}
                            href={`/books/${b.slug}`}
                            style={{
                                borderRadius: 12,
                                overflow: "hidden",
                                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                                background: "white",
                                maxWidth: '100%'
                            }}
                        >
                            <div
                                style={{
                                    height: 150,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    backgroundImage: b.img ? `url(${COVER_BASE}/${b.img})` : undefined,
                                    backgroundColor: b.img ? undefined : "#ddd",
                                }}
                            />

                            <div style={{padding: 16}}>
                                <h2 style={{fontSize: '1.2rem', marginBottom: 12, fontWeight: '600'}}>{b.title ?? b.slug}</h2>
                                <p style={{borderTop: "2px solid #6a3b6d", paddingTop: 12, marginBottom: 12}}>
                                    {b.subtitle ?? ""}
                                </p>

                                <div
                                    className="button"
                                >
                                    Ver contenido
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}

export async function getStaticProps() {
    const books = getAllBooksMeta();
    return {props: {books}};
}
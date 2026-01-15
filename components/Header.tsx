import Link from "next/link";

export default function Header() {
  return (
    <div className="nav_desk">
      <Link href="/" className="logo">
        <img
          src="/assets/images/Logo-CampusAlumno.svg"
          alt="Aulativa Alumnos"
        />
        <h1>Alumno</h1>
      </Link>
    </div>
  );
}
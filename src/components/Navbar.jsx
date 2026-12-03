import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand" aria-label="Kodigo Music, ir al inicio">
        <span className="brand-dot" aria-hidden="true" />
        Kodigo Music
      </Link>
      <nav aria-label="Principal">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/biblioteca">Biblioteca</NavLink>
      </nav>
    </header>
  );
}

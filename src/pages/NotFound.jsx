import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="notfound">
      <h1>Esta pista no existe</h1>
      <p>La página que buscas no está en Kodigo Music.</p>
      <Link to="/" className="btn">Volver al inicio</Link>
    </section>
  );
}

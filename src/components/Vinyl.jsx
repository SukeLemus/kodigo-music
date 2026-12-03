// Disco de vinilo
export default function Vinyl({ spinning }) {
  return (
    <div className={spinning ? "vinyl spinning" : "vinyl"} role="img" aria-label="Disco de vinilo">
      <div className="vinyl-label">
        <span>KM</span>
      </div>
    </div>
  );
}

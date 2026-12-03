import Cover from "./Cover.jsx";
import { formatTime } from "../utils/format.js";

export default function PlayerBar({ player }) {
  const { current, playing, elapsed, togglePlay, next, prev, seek } = player;
  if (!current) return null;

  return (
    <aside className="player" aria-label="Reproductor">
      <div className="player-song">
        <Cover title={current.title} size={44} />
        <div className="song-info">
          <strong>{current.title}</strong>
          <span>{current.artist}</span>
        </div>
      </div>

      <div className="player-controls">
        <button className="icon-btn" onClick={prev} aria-label="Canción anterior">⏮</button>
        <button className="icon-btn big" onClick={togglePlay} aria-label={playing ? "Pausar" : "Reproducir"}>
          {playing ? "❚❚" : "▶"}
        </button>
        <button className="icon-btn" onClick={next} aria-label="Canción siguiente">⏭</button>
      </div>

      <div className="player-progress">
        <span>{formatTime(elapsed)}</span>
        <input
          type="range"
          min="0"
          max={current.duration}
          value={Math.min(elapsed, current.duration)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Posición de la canción"
        />
        <span>{formatTime(current.duration)}</span>
      </div>
    </aside>
  );
}

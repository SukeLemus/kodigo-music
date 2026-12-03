import Cover from "./Cover.jsx";
import { formatTime } from "../utils/format.js";

// Tarjeta de canción
export default function SongCard({ song, isCurrent, isPlaying, onPlay, onToggleFavorite, onDelete }) {
  const active = isCurrent && isPlaying;

  return (
    <li className={isCurrent ? "song current" : "song"}>
      <button
        className="icon-btn play"
        onClick={() => onPlay(song.id)}
        aria-label={`${active ? "Pausar" : "Reproducir"} ${song.title}`}
      >
        {active ? "❚❚" : "▶"}
      </button>
      <Cover title={song.title} />
      <div className="song-info">
        <strong>{song.title}</strong>
        <span>{song.artist} · {song.genre}</span>
      </div>
      <span className="song-time">{formatTime(song.duration)}</span>
      <button
        className={song.favorite ? "icon-btn fav on" : "icon-btn fav"}
        onClick={() => onToggleFavorite(song.id)}
        aria-pressed={song.favorite}
        aria-label={song.favorite ? `Quitar ${song.title} de favoritas` : `Marcar ${song.title} como favorita`}
      >
        {song.favorite ? "♥" : "♡"}
      </button>
      {onDelete && (
        <button className="icon-btn del" onClick={() => onDelete(song.id)} aria-label={`Eliminar ${song.title}`}>
          ✕
        </button>
      )}
    </li>
  );
}

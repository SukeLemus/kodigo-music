import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import SongCard from "../components/SongCard.jsx";
import SongForm from "../components/SongForm.jsx";
import { GENRES } from "../data/songs.js";

export default function Library({ songs, player, onAdd, onDelete, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const genre = searchParams.get("genero") || "";

  function changeGenre(value) {
    setSearchParams(value ? { genero: value } : {});
  }

  const text = query.trim().toLowerCase();
  const visible = songs.filter(
    (s) =>
      (!genre || s.genre === genre) &&
      (!onlyFavorites || s.favorite) &&
      (!text || s.title.toLowerCase().includes(text) || s.artist.toLowerCase().includes(text))
  );

  return (
    <>
      <h1 className="page-title">Mi biblioteca</h1>
      <div className="library">
        <SongForm onAdd={onAdd} />

        <section aria-labelledby="list-title">
          <div className="toolbar">
            <h2 id="list-title">
              {visible.length} {visible.length === 1 ? "canción" : "canciones"}
            </h2>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por canción o artista"
              aria-label="Buscar canciones"
            />
            <select value={genre} onChange={(e) => changeGenre(e.target.value)} aria-label="Filtrar por género">
              <option value="">Todos los géneros</option>
              {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <label className="check">
              <input type="checkbox" checked={onlyFavorites} onChange={(e) => setOnlyFavorites(e.target.checked)} />
              Solo favoritas
            </label>
          </div>

          {visible.length === 0 ? (
            <p className="empty">
              {songs.length === 0
                ? "Tu biblioteca está vacía. Agrega una canción con el formulario."
                : "Ninguna canción coincide con estos filtros."}
            </p>
          ) : (
            <ul className="song-list">
              {visible.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  isCurrent={player.current?.id === song.id}
                  isPlaying={player.playing}
                  onPlay={player.play}
                  onToggleFavorite={onToggleFavorite}
                  onDelete={onDelete}
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

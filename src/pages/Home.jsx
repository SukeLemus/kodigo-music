import { Link } from "react-router-dom";
import SongCard from "../components/SongCard.jsx";
import Vinyl from "../components/Vinyl.jsx";
import { GENRES } from "../data/songs.js";

export default function Home({ songs, player, onToggleFavorite }) {
  const picks = songs.slice(0, 4);
  const playing = player.playing;

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="festive-badge">🎄 Especial Navideño</span>
          <h1>Pon play a lo que te mueve.</h1>
          <p>
            Guarda tus canciones, márcalas como favoritas y arma tu biblioteca. Todo queda en tu
            navegador, sin crear cuenta.
          </p>
          <div className="hero-actions">
            <Link to="/biblioteca" className="btn">Ir a mi biblioteca</Link>
            {songs[0] && (
              <button className="btn ghost" onClick={() => player.play(songs[0].id)}>
                Reproducir algo ya
              </button>
            )}
          </div>
        </div>
        <Vinyl spinning={playing} />
      </section>

      <section aria-labelledby="picks">
        <h2 id="picks">Para empezar</h2>
        {picks.length === 0 ? (
          <p className="empty">Aún no tienes canciones. <Link to="/biblioteca">Agrega la primera.</Link></p>
        ) : (
          <ul className="song-list">
            {picks.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                isCurrent={player.current?.id === song.id}
                isPlaying={playing}
                onPlay={player.play}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="genres">
        <h2 id="genres">Explora por género</h2>
        <div className="chips">
          {GENRES.map((g) => (
            <Link key={g} className="chip" to={`/biblioteca?genero=${encodeURIComponent(g)}`}>{g}</Link>
          ))}
        </div>
      </section>
    </>
  );
}

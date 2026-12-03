import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HolidayLights from "./components/HolidayLights.jsx";
import PlayerBar from "./components/PlayerBar.jsx";
import Snowfall from "./components/Snowfall.jsx";
import Home from "./pages/Home.jsx";
import Library from "./pages/Library.jsx";
import NotFound from "./pages/NotFound.jsx";
import usePlayer from "./hooks/usePlayer.js";
import { INITIAL_SONGS } from "./data/songs.js";

const STORAGE_KEY = "kodigo-music-songs";

function loadSongs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    return Array.isArray(parsed) ? parsed : INITIAL_SONGS;
  } catch {
    return INITIAL_SONGS;
  }
}

export default function App() {
  const [songs, setSongs] = useState(loadSongs);
  const player = usePlayer(songs);

  // Persistir biblioteca
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    } catch {
    }
  }, [songs]);

  const addSong = (song) => setSongs((prev) => [{ ...song, id: Date.now(), favorite: false }, ...prev]);
  const deleteSong = (id) => setSongs((prev) => prev.filter((s) => s.id !== id));
  const toggleFavorite = (id) =>
    setSongs((prev) => prev.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s)));

  const shared = { songs, player, onToggleFavorite: toggleFavorite };

  return (
    <div className={player.current ? "app has-player" : "app"}>
      <Snowfall />
      <Navbar />
      <HolidayLights />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/biblioteca" element={<Library {...shared} onAdd={addSong} onDelete={deleteSong} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <PlayerBar player={player} />
    </div>
  );
}

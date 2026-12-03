import { useEffect, useState } from "react";

// Hook del reproductor
export default function usePlayer(songs) {
  const [currentId, setCurrentId] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const current = songs.find((s) => s.id === currentId) || null;

  function play(id) {
    if (id === currentId) {
      setPlaying((p) => !p);
    } else {
      setCurrentId(id);
      setElapsed(0);
      setPlaying(true);
    }
  }

  function skip(step) {
    if (songs.length === 0) return;
    const index = songs.findIndex((s) => s.id === currentId);
    const next = songs[(index + step + songs.length) % songs.length];
    setCurrentId(next.id);
    setElapsed(0);
    setPlaying(true);
  }

  // Temporizador de reproducción
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, [playing, currentId]);

  // Siguiente canción automática
  useEffect(() => {
    if (current && elapsed >= current.duration) skip(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);

  // Reiniciar si se elimina la canción actual
  useEffect(() => {
    if (currentId !== null && !current) {
      setCurrentId(null);
      setPlaying(false);
      setElapsed(0);
    }
  }, [current, currentId]);

  return {
    current,
    playing,
    elapsed,
    play,
    next: () => skip(1),
    prev: () => skip(-1),
    togglePlay: () => setPlaying((p) => !p),
    seek: setElapsed,
  };
}

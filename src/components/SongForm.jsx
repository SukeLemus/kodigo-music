import { useState } from "react";
import FormField from "./FormField.jsx";
import { GENRES } from "../data/songs.js";
import { parseDuration } from "../utils/format.js";

const EMPTY = { title: "", artist: "", genre: "", duration: "" };

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = "Escribe el nombre de la canción.";
  else if (values.title.trim().length > 60) errors.title = "Máximo 60 caracteres.";

  if (!values.artist.trim()) errors.artist = "Escribe el nombre del artista.";
  else if (values.artist.trim().length > 40) errors.artist = "Máximo 40 caracteres.";

  if (!values.genre) errors.genre = "Elige un género.";

  if (!values.duration.trim()) errors.duration = "Escribe la duración.";
  else if (parseDuration(values.duration) === null) errors.duration = "Usa el formato m:ss, por ejemplo 3:45.";

  return errors;
}

export default function SongForm({ onAdd }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [added, setAdded] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setAdded("");
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onAdd({
      title: values.title.trim(),
      artist: values.artist.trim(),
      genre: values.genre,
      duration: parseDuration(values.duration),
    });
    setAdded(`"${values.title.trim()}" se agregó a tu biblioteca.`);
    setValues(EMPTY);
  }

  const describe = (id) => (errors[id] ? `${id}-error` : undefined);

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <h2>Agregar canción</h2>

      <FormField id="title" label="Canción" error={errors.title}>
        <input id="title" name="title" value={values.title} onChange={handleChange}
          placeholder="Ej. Volcán de Neón" aria-invalid={!!errors.title} aria-describedby={describe("title")} />
      </FormField>

      <FormField id="artist" label="Artista" error={errors.artist}>
        <input id="artist" name="artist" value={values.artist} onChange={handleChange}
          placeholder="Ej. Los Izalcos" aria-invalid={!!errors.artist} aria-describedby={describe("artist")} />
      </FormField>

      <div className="row">
        <FormField id="genre" label="Género" error={errors.genre}>
          <select id="genre" name="genre" value={values.genre} onChange={handleChange}
            aria-invalid={!!errors.genre} aria-describedby={describe("genre")}>
            <option value="">Elige uno</option>
            {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </FormField>

        <FormField id="duration" label="Duración" error={errors.duration}>
          <input id="duration" name="duration" value={values.duration} onChange={handleChange}
            placeholder="3:45" inputMode="numeric" aria-invalid={!!errors.duration} aria-describedby={describe("duration")} />
        </FormField>
      </div>

      <button type="submit" className="btn">Agregar a la biblioteca</button>
      {added && <p className="success" role="status">{added}</p>}
    </form>
  );
}

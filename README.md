# Kodigo Music 🎧

SPA de música digital hecha con React + Vite + react-router-dom.

## Cómo correrla

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera la carpeta dist/
```

## Qué incluye

- **Rutas** (react-router-dom): `/` Inicio, `/biblioteca` Biblioteca y una página 404.
- **Componentes reutilizables**: `SongCard`, `FormField`, `Cover`, `Vinyl`, `Navbar`, `PlayerBar`, `Snowfall`, `HolidayLights`.
- **Estado**: `useState` (canciones, formulario, filtros) y `useEffect` (guardar en localStorage y reproductor).
- **Formulario con validaciones**: no permite enviar campos vacíos; duración con formato `m:ss`.
- **Responsive**: diseño mobile-first con tres puntos de quiebre.

## Despliegue

**Netlify**: sube el repo a GitHub → Add new site → Import from Git. Build: `npm run build`, publish: `dist`.
**Vercel**: Import Project desde GitHub. Detecta Vite automáticamente.

Los archivos `public/_redirects` (Netlify) y `vercel.json` (Vercel) hacen que recargar `/biblioteca` no dé error 404.

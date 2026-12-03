import { hueFromText } from "../utils/format.js";

const FESTIVE_GRADIENTS = [
  "linear-gradient(135deg, #c81e37, #7a1020)",
  "linear-gradient(135deg, #1b7f46, #0f4d2a)",
  "linear-gradient(135deg, #e5b23c, #a86c14)",
  "linear-gradient(135deg, #c81e37, #1b7f46)",
  "linear-gradient(135deg, #1b7f46, #d49b2a)",
  "linear-gradient(135deg, #b81d33, #d99b26)",
];

// Portada generada
export default function Cover({ title, size = 52 }) {
  const index = hueFromText(title) % FESTIVE_GRADIENTS.length;
  return (
    <div
      className="cover"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.45,
        background: FESTIVE_GRADIENTS[index],
      }}
    >
      {title.charAt(0).toUpperCase()}
    </div>
  );
}

import { hueFromText } from "../utils/format.js";

const FESTIVE_GRADIENTS = [
  "linear-gradient(135deg, #d88b28, #8f1d2c)",
  "linear-gradient(135deg, #9a2444, #3d1852)",
  "linear-gradient(135deg, #c9303e, #6d2049)",
  "linear-gradient(135deg, #1d7a46, #8c5319)",
  "linear-gradient(135deg, #c47922, #4d195e)",
  "linear-gradient(135deg, #a62639, #d4882a)",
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

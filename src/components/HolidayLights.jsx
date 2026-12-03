// Guirnalda de luces navideñas
const BULBS = Array.from({ length: 18 }, (_, i) => i);

export default function HolidayLights() {
  return (
    <div className="holiday-lights" aria-hidden="true">
      {BULBS.map((i) => (
        <span key={i} className={`bulb bulb-${i % 4}`} style={{ animationDelay: `${(i % 4) * 0.45}s` }} />
      ))}
    </div>
  );
}

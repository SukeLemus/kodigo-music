import { useEffect, useRef } from "react";

// Efecto de nieve
export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const createFlake = (randomY = false) => {
      const bokeh = Math.random() < 0.22;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        radius: bokeh ? 3.2 + Math.random() * 2.5 : 1.1 + Math.random() * 2.1,
        speedY: bokeh ? 0.35 + Math.random() * 0.55 : 0.6 + Math.random() * 1.2,
        swayAmp: 0.25 + Math.random() * 0.7,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        opacity: bokeh ? 0.14 + Math.random() * 0.18 : 0.35 + Math.random() * 0.5,
        bokeh,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const flakeCount = Math.min(85, Math.max(40, Math.floor((width * height) / 19000)));
    const flakes = Array.from({ length: flakeCount }, () => createFlake(true));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        if (!reducedMotion) {
          flake.y += flake.speedY;
          flake.phase += flake.swayFreq;
          flake.x += Math.sin(flake.phase) * flake.swayAmp;

          if (flake.y > height + 12) {
            flake.y = -12;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + 12) flake.x = -12;
          else if (flake.x < -12) flake.x = width + 12;
        }

        ctx.beginPath();
        if (flake.bokeh) {
          const r = flake.radius * 1.8;
          const glow = ctx.createRadialGradient(flake.x, flake.y, 0, flake.x, flake.y, r);
          glow.addColorStop(0, `rgba(255, 255, 255, ${flake.opacity})`);
          glow.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = glow;
          ctx.arc(flake.x, flake.y, r, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}

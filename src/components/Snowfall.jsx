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

    const createFlake = (randomY = false) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: 1.2 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 1.15,
      swayAmp: 0.25 + Math.random() * 0.65,
      swayFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.25 + Math.random() * 0.55,
    });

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
    const flakeCount = Math.min(75, Math.max(35, Math.floor((width * height) / 22000)));
    const flakes = Array.from({ length: flakeCount }, () => createFlake(true));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        if (!reducedMotion) {
          flake.y += flake.speedY;
          flake.phase += flake.swayFreq;
          flake.x += Math.sin(flake.phase) * flake.swayAmp;

          if (flake.y > height + 10) {
            flake.y = -10;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + 10) flake.x = -10;
          else if (flake.x < -10) flake.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 240, ${flake.opacity})`;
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

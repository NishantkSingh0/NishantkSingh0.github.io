import { useEffect, useRef } from "react";

/**
 * Faithful React port of the particles.js "network buildup" used in the
 * original portfolio (same config as app.js):
 *  - 80 base particles, density-scaled (value_area: 800)
 *  - color #868686, opacity 0.5, random size up to 5
 *  - linked lines within 150px (opacity 0.4, width 1)
 *  - speed 6, random direction, out_mode "out"
 *  - hover: repulse (200px), click: push 4 particles
 *  - retina aware
 */
export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const CONFIG = {
      count: 80,
      densityArea: 800,
      color: "#868686",
      opacity: 0.5,
      size: 5,
      linkDistance: 150,
      linkOpacity: 0.4,
      linkWidth: 1,
      speed: 6,
      repulseDistance: 200,
      pushCount: 4,
    };

    const dpr = window.devicePixelRatio || 1;
    let W = 0;
    let H = 0;
    let particles = [];
    let rafId = null;
    const mouse = { x: null, y: null };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const makeParticle = (x, y) => ({
      x: x ?? Math.random() * W,
      y: y ?? Math.random() * H,
      vx: (Math.random() - 0.5) * CONFIG.speed,
      vy: (Math.random() - 0.5) * CONFIG.speed,
      r: rand(0.1, CONFIG.size),
      o: CONFIG.opacity,
    });

    const targetCount = () =>
      Math.max(1, Math.round((CONFIG.count * ((W * H) / 1000)) / CONFIG.densityArea));

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = targetCount();
      while (particles.length < n) particles.push(makeParticle());
      particles.length = n;
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (let i = 0; i < CONFIG.pushCount; i++) {
        particles.push(makeParticle(x + rand(-20, 20), y + rand(-20, 20)));
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, W, H);

      // update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // out_mode "out": wrap around edges
        if (p.x - p.r > W) p.x = -p.r;
        else if (p.x + p.r < 0) p.x = W + p.r;
        if (p.y - p.r > H) p.y = -p.r;
        else if (p.y + p.r < 0) p.y = H + p.r;

        // repulse
        if (mouse.x != null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < CONFIG.repulseDistance && d > 0) {
            const f = (1 - d / CONFIG.repulseDistance) * 6;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
      }

      // draw linked lines
      ctx.strokeStyle = CONFIG.color;
      ctx.lineWidth = CONFIG.linkWidth;
      const d2max = CONFIG.linkDistance * CONFIG.linkDistance;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < d2max) {
            const d = Math.sqrt(d2);
            ctx.globalAlpha = (1 - d / CONFIG.linkDistance) * CONFIG.linkOpacity;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // draw particles
      ctx.globalAlpha = 1;
      ctx.fillStyle = CONFIG.color;
      for (const p of particles) {
        ctx.globalAlpha = p.o;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(step);
    };

    resize();
    step();

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={canvasRef} id="particles-js" className="absolute inset-0 h-full w-full" />;
}

import { useRef } from "react";

/**
 * Lightweight replacement for VanillaTilt (max: 15).
 * Wraps children and applies a perspective tilt following the cursor.
 */
export default function Tilt({ children, className = "", max = 15 }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={ref}
      className={`[transform:perspective(1000px)_rotateX(0deg)_rotateY(0deg)] [transform-style:preserve-3d] transition-transform duration-300 ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

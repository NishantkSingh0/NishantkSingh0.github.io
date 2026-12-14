import { useEffect, useRef, useState } from "react";

/**
 * IntersectionObserver-based replacement for ScrollReveal:
 * slides in from top (80px) over 1s, re-triggers on re-entry
 * unless `once` is set (mirrors reset:true / cert slides).
 */
export default function Reveal({ children, className = "", delay = 0, once = false, as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`rvl ${visible ? "rvl-show" : ""} ${className}`}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}

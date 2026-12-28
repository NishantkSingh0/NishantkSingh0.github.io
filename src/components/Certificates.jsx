import { useEffect, useRef, useState } from "react";
import { certSlides } from "../data/content";

export default function Certificates() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideRefs = useRef([]);

  // once-only reveal per slide, staggered like the original
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    slideRefs.current.forEach((slide, i) => {
      if (slide) {
        slide.style.transitionDelay = `${i * 0.25}s`;
        observer.observe(slide);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="certificates" id="certificates">
      <h2 className="heading">
        <i className="fa-solid fa-medal"></i> My <span>Certifications</span>
      </h2>
      <div className="Underline3"></div>
      <div className="slider">
        <div className="slides" id="slides" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {certSlides.map((slide, s) => (
            <div className="slide" key={s} ref={(el) => (slideRefs.current[s] = el)}>
              {slide.map((cert, c) => (
                <img
                  key={c}
                  src={cert.src}
                  alt={`Nishant Singh certification ${s * 15 + c + 1}`}
                  loading="lazy"
                  decoding="async"
                  className={cert.hideOnMobile ? "HideOnMobile" : ""}
                  style={{ cursor: "pointer" }}
                  onClick={() => window.open(cert.link, "_blank")}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="controls">
        <button onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))} aria-label="Previous slide">
          ⇐
        </button>
        &nbsp;&nbsp;&nbsp;
        <button onClick={() => setCurrentIndex((i) => Math.min(certSlides.length - 1, i + 1))} aria-label="Next slide">
          ⇒
        </button>
      </div>
    </section>
  );
}

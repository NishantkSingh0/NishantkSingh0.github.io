import { useLenis } from "lenis/react";
import { socials } from "../data/content";

export default function Footer() {
  const lenis = useLenis();

  const scrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -65, duration: 1.4 });
    else window.scrollTo({ top: target.offsetTop - 65, behavior: "smooth" });
  };

  return (
    <section className="footer">
      <div className="box-container">
        <div className="box">
          <h3>Hi again!</h3>
          <p>Appreciating your time. spent on my portfolio. Connect with me over socials.</p>
          <p className="desktop-only">
            Open to collaborate on exciting tech projects! Drop me an email and let's build something innovative
            together.
          </p>
        </div>
        <div className="box">
          <h3>Quick View</h3>
          <a href="#home" onClick={(e) => scrollTo(e, "home")}>
            <i className="fas fa-chevron-circle-right"></i> Home
          </a>
          <a href="#about" onClick={(e) => scrollTo(e, "about")}>
            <i className="fas fa-chevron-circle-right"></i> About
          </a>
          <a href="#experience" onClick={(e) => scrollTo(e, "experience")}>
            <i className="fas fa-chevron-circle-right"></i> Experience
          </a>
          <a href="#research" onClick={(e) => scrollTo(e, "research")}>
            <i className="fas fa-chevron-circle-right"></i> Research
          </a>
          <a href="#skills" onClick={(e) => scrollTo(e, "skills")}>
            <i className="fas fa-chevron-circle-right"></i> Skills
          </a>
          <a href="#education" onClick={(e) => scrollTo(e, "education")}>
            <i className="fas fa-chevron-circle-right"></i> Education
          </a>
          <a href="#work" onClick={(e) => scrollTo(e, "work")}>
            <i className="fas fa-chevron-circle-right"></i> Projects
          </a>
        </div>
        <div className="box">
          <h3>Contact info</h3>
          <p style={{ display: "flex", alignItems: "center" }}>
            <i className="fas fa-envelope" style={{ marginRight: "2px" }}></i>
            <a
              href="mailto:nishantsingh.talk@gmail.com"
              style={{ textTransform: "lowercase", fontWeight: "bold", textDecoration: "none" }}
            >
              nishantsingh.talk@gmail.com
            </a>
          </p>
          <p style={{ display: "flex", alignItems: "center" }}>
            <i className="fas fa-globe" style={{ marginRight: "2px" }}></i>
            <a
              href="https://share.google/iAVxRLwgFmWhp7qgw"
              style={{ fontWeight: "bold", textDecoration: "none" }}
              target="_blank"
              rel="noreferrer"
            >
              Noida, UTTARPRADESH
            </a>
          </p>

          <div className="share">
            {socials.map((s) => (
              <a key={s.label} className={s.cls} aria-label={s.label} href={s.href} target="_blank" rel="noreferrer">
                <i className={s.icon}></i>
              </a>
            ))}
            <a className="twitter" aria-label="twitter" href="https://x.com/Nishantksingh0" target="_blank" rel="noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>
      <h2 className="credit">Let's Connect..</h2>
    </section>
  );
}

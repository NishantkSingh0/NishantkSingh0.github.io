import Particles from "./Particles";
import MusicPlayer from "./MusicPlayer";
import Reveal from "./Reveal";
import useTyping from "../hooks/useTyping";
import { useLenis } from "lenis/react";
import { socials, typingStrings } from "../data/content";

export default function Home() {
  const typed = useTyping(typingStrings);
  const lenis = useLenis();

  const scrollToAbout = (e) => {
    e.preventDefault();
    const target = document.getElementById("about");
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -65, duration: 1.4 });
    else window.scrollTo({ top: target.offsetTop - 65, behavior: "smooth" });
  };

  return (
    <section className="home" id="home">
      <div className="DeskOnly">
        <Particles />
        <div className="content" style={{ marginTop: "50px" }}>
          <Reveal delay={200}>
            <h1>
              Hi There,
              <br /> I'm Nishant Singh<span></span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p>
              <span className="typing-text">
                {typed}
                <span className="typed-cursor" aria-hidden="true">
                  |
                </span>
              </span>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <a href="#about" className="btn" onClick={scrollToAbout}>
              <span style={{ textTransform: "none" }}>Have a look</span>
              <i className="fas fa-arrow-circle-down"></i>
            </a>
          </Reveal>
          <div className="socials">
            <ul className="social-icons">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className={s.cls} aria-label={s.label} href={s.href} target="_blank" rel="noreferrer">
                    <i className={s.icon}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="iframe-container">
        <MusicPlayer />
      </div>
    </section>
  );
}

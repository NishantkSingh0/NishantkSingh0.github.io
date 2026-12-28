import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { badges, navLinks } from "../data/content";
import { asset } from "../lib/asset";

const FIREBASE_URL = "https://resume-builder-suggestions-default-rtdb.firebaseio.com/PortfolioView.json";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [viewCount, setViewCount] = useState("Loading...");

  // Firebase view counter (same endpoint as the original site)
  useEffect(() => {
    fetch(FIREBASE_URL)
      .then((res) => res.json())
      .then((current) => {
        const updated = (current || 0) + 1;
        fetch(FIREBASE_URL, {
          method: "PUT",
          body: JSON.stringify(updated),
          headers: { "Content-Type": "application/json" },
        }).catch(() => {});
        setViewCount(updated);
      })
      .catch((err) => {
        console.error("Error fetching views:", err);
        setViewCount("Loading..");
      });
  }, []);

  // scroll spy + close mobile menu on scroll
  useEffect(() => {
    const onScroll = () => {
      setMenuOpen(false);
      const top = window.scrollY;
      const sections = document.querySelectorAll("section");
      let current = "home";
      sections.forEach((sec) => {
        const offset = sec.offsetTop - 200;
        if (sec.id && top > offset && top < offset + sec.offsetHeight) current = sec.id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lenis = useLenis();

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -65, duration: 1.4 });
    else window.scrollTo({ top: target.offsetTop - 65, behavior: "smooth" });
  };

  return (
    <header>
      <div className="subCont">
        {badges.map((b, i) => (
          <div className="badges" key={i}>
            <img className="badgeImg" src={asset(b.img)} alt={b.alt} loading="lazy" decoding="async" />
            <div className="message">{b.message}</div>
          </div>
        ))}
      </div>
      <div
        id="menu"
        className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}
        onClick={() => setMenuOpen((v) => !v)}
      ></div>
      <nav className={`navbar ${menuOpen ? "nav-toggle" : ""}`}>
        <ul>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={active === l.id ? "active" : ""}
                onClick={(e) => handleNavClick(e, l.id)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <i className="fas fa-eye" title="Number of peoples engaged here"></i>&nbsp;&nbsp;&nbsp;
            <span id="viewCount">{viewCount}</span>
          </li>
        </ul>
      </nav>
    </header>
  );
}

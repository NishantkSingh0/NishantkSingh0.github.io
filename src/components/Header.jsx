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
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else window.scrollTo({ top: target.offsetTop - 100, behavior: "smooth" });
  };

  return (
    <header className="fixed left-5 right-5 top-5 z-[1000] flex h-[6rem] items-center justify-between rounded-[15px] bg-[#1a233a] px-[10%] py-[1.7rem] opacity-90 shadow-[0_1px_4px_rgba(146,161,176,0.3)] max-[768px]:p-[1.7rem]">
    <div className="mt-[10px] flex">
        {badges.map((b, i) => (
        <div className="group relative mb-[2px] ml-[20px] inline-block" key={i}>
          <img className="mt-[2px] size-[40px] rounded-full opacity-90 max-[768px]:size-[35px]" src={asset(b.img)} alt={b.alt} loading="lazy" decoding="async" />
          <div className="invisible absolute left-1/2 top-[110%] w-[400px] -translate-x-1/2 rounded-[5px] bg-black/80 p-[10px] text-center text-[14px] text-white opacity-0 transition-opacity duration-300 group-hover:visible group-hover:opacity-100 max-[900px]:ml-[40px] max-[900px]:w-[240px] [&_a]:text-[#779af8]">{b.message}</div>
          </div>
        ))}
      </div>
      <div
        id="menu"
      className={`fas ${menuOpen ? "fa-times" : "fa-bars"} hidden cursor-pointer text-[3rem] text-[#e8eaf6] max-[1200px]:block`}
        onClick={() => setMenuOpen((v) => !v)}
      ></div>
    <nav className={`relative right-auto top-auto h-auto w-auto bg-transparent text-left transition-transform max-[1200px]:fixed max-[1200px]:right-0 max-[1200px]:top-[6.5rem] max-[1200px]:h-full max-[1200px]:w-[70%] max-[1200px]:bg-[#1a233a] max-[1200px]:items-start ${menuOpen ? "max-[1200px]:translate-x-0" : "max-[1200px]:translate-x-[120%]"}`}>
      <ul className="flex list-none items-center justify-center max-[1200px]:flex-col max-[1200px]:p-[1rem]">
          {navLinks.map((l) => (
          <li className="ml-[2.5rem] max-[1200px]:my-[1rem] max-[1200px]:w-[26rem] max-[1200px]:rounded-[0.5rem] max-[1200px]:text-center" key={l.id}>
              <a
                href={`#${l.id}`}
              className={`block text-[1.57rem] font-semibold tracking-[0.04rem] text-[#e8eaf6] transition-colors hover:border-b-[0.2rem] hover:border-[#0c56c4] hover:py-[0.5rem] max-[1200px]:p-[1rem] max-[1200px]:text-left max-[1200px]:text-[2rem] ${active === l.id ? "border-b-[0.2rem] border-[#0c56c4] py-[0.5rem] max-[1200px]:border-b-[0.5rem] max-[1200px]:border-[#0c56c4]" : ""}`}
                onClick={(e) => handleNavClick(e, l.id)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <i className="fas fa-eye" title="Number of peoples engaged here"></i>&nbsp;&nbsp;&nbsp;
            <span className="text-[1.57rem] font-semibold text-[#e8eaf6] max-[1200px]:p-[1rem] max-[1200px]:text-[2rem]" id="viewCount">{viewCount}</span>
          </li>
        </ul>
      </nav>
    </header>
  );
}

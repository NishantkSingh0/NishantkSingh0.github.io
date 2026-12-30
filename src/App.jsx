import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ResearchInterests from "./components/ResearchInterests";
import Projects from "./components/Projects";
import FullstackProjects from "./components/FullstackProjects";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Footer from "./components/Footer";
import { asset } from "./lib/asset";

export default function App() {
  const [showTop, setShowTop] = useState(false);
  const lenis = useLenis();

  // Google Analytics (same tag as the original site)
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-13L7JE0MJB";
    script.onload = () => {
      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      gtag("js", new Date());
      gtag("config", "G-13L7JE0MJB");
    };
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll animations: none, handled by pure CSS (animation-timeline: view())
  // so refresh can never desync positions

  // restore title / favicon on tab visibility (same as original)
  useEffect(() => {
    const onVisibility = () => {
      document.title = "Nishant Singh | Data Scientist, AI Engineer & ML/DL Researcher";
      const fav = document.getElementById("favicon");
      if (fav) fav.setAttribute("href", asset("Images/N.png"));
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // disable developer-mode shortcuts (same behavior as original script.js)
  useEffect(() => {
    const onKeydown = (e) => {
      if (e.keyCode === 123) return false;
      if (e.ctrlKey && e.shiftKey && ["I", "C", "J"].includes(e.key.toUpperCase())) return false;
      if (e.ctrlKey && e.key.toUpperCase() === "U") return false;
    };
    document.onkeydown = onKeydown;
    return () => {
      document.onkeydown = null;
    };
  }, []);

  const scrollTop = (e) => {
    e.preventDefault();
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <Home />
      <About />
      <Skills />
      <Experience />
      <ResearchInterests />
      <Projects />
      <FullstackProjects />
      <Education />
      <Certificates />
      <Footer />
      <a
        href="#home"
        aria-label="ScrollTop"
        className={`fas fa-angle-up fixed right-5 z-[1000] rounded-full bg-[#2528c2] px-[1.5rem] py-[1.3rem] text-[2rem] text-white transition-[top] duration-1000 ${showTop ? "top-[calc(100%-12rem)]" : "top-[-140%]"}`}
        id="scroll-top"
        onClick={scrollTop}
      ></a>
    </>
  );
}

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ResearchInterests from "./components/ResearchInterests";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Footer from "./components/Footer";
import { asset } from "./lib/asset";

gsap.registerPlugin(ScrollTrigger);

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

  // sync ScrollTrigger with Lenis scroll
  useEffect(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    return () => lenis.off("scroll", ScrollTrigger.update);
  }, [lenis]);

  // scroll-driven animations (parallax / scrub / staggered entrances)
  useEffect(() => {
    const ctx = gsap.context(() => {
      // hero content drifts up and fades while scrolling away
      gsap.to(".home .content", {
        yPercent: -20,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".home", start: "top top", end: "bottom top", scrub: true },
      });

      // section headings slide in
      gsap.utils.toArray("section .heading").forEach((el) => {
        gsap.from(el, {
          y: 70,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // underlines draw in from the left
      gsap.utils.toArray(".Underline, .Underline2, .Underline3").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });

      // about image parallax
      gsap.to(".about .row .image", {
        y: -50,
        ease: "none",
        scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true },
      });

      // experience entries slide in from their timeline side
      gsap.utils.toArray(".experience .container").forEach((el) => {
        gsap.from(el.querySelector(".content"), {
          x: el.classList.contains("right") ? 70 : -70,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // research papers drift at alternating speeds (column parallax)
      gsap.utils.toArray(".research .paper").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: i % 2 ? 40 : -40 },
          {
            y: i % 2 ? -40 : 40,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // subtle parallax inside project card images
      gsap.utils.toArray(".work .box img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.15 },
          {
            yPercent: 6,
            scale: 1.15,
            ease: "none",
            scrollTrigger: { trigger: img.closest(".box"), start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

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
      <Education />
      <Certificates />
      <Footer />
      <a
        href="#home"
        aria-label="ScrollTop"
        className={`fas fa-angle-up ${showTop ? "active" : ""}`}
        id="scroll-top"
        onClick={scrollTop}
      ></a>
    </>
  );
}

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
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else window.scrollTo({ top: target.offsetTop - 100, behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen flex-wrap items-center gap-[1.5rem] px-[9%] py-[2rem] max-[500px]:px-[2rem]" id="home">
      <div className="relative z-[1] max-w-[75%] max-[1024px]:max-w-full">
        <Particles />
        <div className="relative z-[1] mt-[50px] flex-[1_1_40rem] pt-[1rem]">
          <Reveal delay={200}>
            <h1 className="text-[5rem] font-extrabold text-[#e0e0e0]">
              Hi There,
              <br /> I'm Nishant Singh<span className="text-[#301b08]"></span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="py-[1rem] text-[2.5rem] font-semibold text-[#0c56c4] max-[500px]:text-[2.2rem]">
              <span className="py-[1rem] text-[2.5rem] font-semibold text-[#b0bec5] max-[500px]:text-[2.2rem]">
                {typed}
                <span className="animate-[typed-blink_0.7s_infinite]" aria-hidden="true">
                  |
                </span>
              </span>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <a
              href="#about"
              className="absolute mt-[1rem] rounded-[4em] bg-[#048f3e] px-[3rem] py-[1.6rem] font-nunito text-white shadow-[0_5px_18px_rgba(5,126,41,0.6)] hover:[&>i]:translate-x-[7px] max-[500px]:my-[4rem]"
              onClick={scrollToAbout}
            >
              <span className="text-[1.7rem] font-bold normal-case tracking-[0.1rem]">Have a look</span>
              <i className="fas fa-arrow-circle-down ml-[0.3rem] text-[1.5rem] transition-transform duration-300"></i>
            </a>
          </Reveal>
          <div className="relative mt-[9rem] max-[500px]:mt-[12rem]">
            <ul className="m-0 list-none p-0">
              {socials.map((s) => (
                <li className="mb-[14px] inline-block" key={s.label}>
                  <a
                    className="mr-[8px] inline-block size-[44px] rounded-full bg-[#141e38] text-center text-[2rem] leading-[44px] text-[#e0e0e0] hover:bg-[#0685da] hover:text-white"
                    aria-label={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className={s.icon}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="absolute right-[1vw] top-[28vh] z-[1] h-[300px] w-[400px] origin-top-right scale-[0.99] overflow-hidden max-[1024px]:hidden">
        <MusicPlayer />
      </div>
    </section>
  );
}

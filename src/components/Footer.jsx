import { useLenis } from "lenis/react";
import { socials } from "../data/content";

export default function Footer() {
  const lenis = useLenis();

  const scrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else window.scrollTo({ top: target.offsetTop - 100, behavior: "smooth" });
  };

  return (
    <section className="min-h-0 bg-[rgb(0,1,43)] px-[9%] pb-[2rem] pt-0 max-[500px]:px-[2rem]">
      <div className="flex flex-wrap justify-center">
        <div className="m-[2.5rem] flex-[1_1_25rem] max-[450px]:m-[1.5rem]">
          <h3 className="pb-[1rem] text-[2.5rem] font-normal text-white">Hi again!</h3>
          <p className="py-[0.7rem] text-[1.5rem] text-[#ccc] normal-case">Appreciating your time. spent on my portfolio. Connect with me over socials.</p>
          <p className="hidden py-[0.7rem] text-[1.5rem] text-[#ccc] normal-case min-[900px]:block">
            Open to collaborate on exciting tech projects! Drop me an email and let's build something innovative
            together.
          </p>
        </div>
        <div className="m-[2.5rem] flex-[1_1_25rem] max-[450px]:m-[1.5rem]">
          <h3 className="pb-[1rem] text-[2.5rem] font-normal text-white">Quick View</h3>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#home" onClick={(e) => scrollTo(e, "home")}>
            <i className="fas fa-chevron-circle-right"></i> Home
          </a>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#about" onClick={(e) => scrollTo(e, "about")}>
            <i className="fas fa-chevron-circle-right"></i> About
          </a>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#experience" onClick={(e) => scrollTo(e, "experience")}>
            <i className="fas fa-chevron-circle-right"></i> Experience
          </a>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#research" onClick={(e) => scrollTo(e, "research")}>
            <i className="fas fa-chevron-circle-right"></i> Research
          </a>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#skills" onClick={(e) => scrollTo(e, "skills")}>
            <i className="fas fa-chevron-circle-right"></i> Skills
          </a>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#education" onClick={(e) => scrollTo(e, "education")}>
            <i className="fas fa-chevron-circle-right"></i> Education
          </a>
          <a className="block py-[0.3rem] text-[1.5rem] text-[#eee] hover:text-[#ffae00]" href="#work" onClick={(e) => scrollTo(e, "work")}>
            <i className="fas fa-chevron-circle-right"></i> Projects
          </a>
        </div>
        <div className="m-[2.5rem] flex-[1_1_25rem] max-[450px]:m-[1.5rem]">
          <h3 className="pb-[1rem] text-[2.5rem] font-normal text-white">Contact info</h3>
          <p className="flex items-center py-[0.7rem] text-[1.5rem] text-[#ccc]">
            <i className="fas fa-envelope mr-[2px] pr-[1rem] text-[#ffae00]"></i>
            <a
              href="mailto:nishantsingh.talk@gmail.com"
              className="font-bold normal-case text-white"
            >
              nishantsingh.talk@gmail.com
            </a>
          </p>
          <p className="flex items-center py-[0.7rem] text-[1.5rem] text-[#ccc]">
            <i className="fas fa-globe mr-[2px] pr-[1rem] text-[#ffae00]"></i>
            <a
              href="https://share.google/iAVxRLwgFmWhp7qgw"
              className="font-bold text-white"
              target="_blank"
              rel="noreferrer"
            >
              Noida, UTTARPRADESH
            </a>
          </p>

          <div className="flex flex-wrap py-[1rem]">
            {socials.map((s) => (
              <a key={s.label} className="mr-[1rem] size-[4rem] rounded-full bg-[#e8eaf6] p-[0.8rem] text-center text-[1.7rem] text-[#02094b] hover:scale-[0.98] hover:border-[0.1rem] hover:border-[#b4b2b2] hover:bg-transparent hover:text-[#ffae00]" aria-label={s.label} href={s.href} target="_blank" rel="noreferrer">
                <i className={s.icon}></i>
              </a>
            ))}
            <a className="mr-[1rem] size-[4rem] rounded-full bg-[#e8eaf6] p-[0.8rem] text-center text-[1.7rem] text-[#02094b] hover:scale-[0.98] hover:border-[0.1rem] hover:border-[#b4b2b2] hover:bg-transparent hover:text-[#ffae00]" aria-label="twitter" href="https://x.com/Nishantksingh0" target="_blank" rel="noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>
      <h2 className="border-t border-white/20 pt-[1rem] text-center font-nunito text-[1.5rem] font-semibold text-white">Let's Connect..</h2>
    </section>
  );
}

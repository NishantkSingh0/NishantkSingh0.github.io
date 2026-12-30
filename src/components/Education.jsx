import Reveal from "./Reveal";
import { education } from "../data/content";
import { asset } from "../lib/asset";

export default function Education() {
  return (
    <section className="min-h-[80vh] bg-[#11324b] px-[9%] py-[2rem] max-[500px]:px-[2rem]" id="education">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(235,215,215)]">
        <i className="fas fa-graduation-cap"></i> My <span className="text-[#0f8adb]">Education</span>
      </h2>
      <div className="mx-auto mb-[18px] mt-[5px] h-[4px] w-[230px] rounded-full bg-[#9e9e9e]"></div>
      <p className="mt-[0.5rem] text-center font-nunito text-[1.5rem] font-bold text-white">Degrees measure credentials, but skills paint the canvas of innovation and expertise.</p>

      <div className="flex flex-col flex-wrap items-center justify-center">
        {education.map((ed, i) => (
          <Reveal key={ed.degree} className="relative mt-[2rem] flex w-[80%] flex-row overflow-hidden rounded-[1rem] bg-[#383b3f] text-center shadow-[0.2rem_0.5rem_1rem_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.03] hover:shadow-[1rem_0.5rem_1.2rem_rgba(0,0,0,0.3)] max-[900px]:w-full max-[900px]:flex-col" delay={i * 200}>
            <div className="w-full flex-[1_1_20rem] opacity-80 max-[900px]:h-[25rem]">
              <img className="relative h-full w-full object-cover" draggable="false" src={asset(ed.img)} alt={ed.alt} loading="lazy" decoding="async" />
            </div>
            <div className="relative flex flex-[1_1_70rem] flex-col flex-wrap p-[1rem] max-[900px]:flex-none">
              <h3 className="ml-[1rem] py-[0.5rem] text-left text-[2.5rem] font-semibold text-[#e8eaf6]">{ed.degree}</h3>
              <p className="ml-[1rem] text-left text-[1.5rem]">
                <a className="text-[rgb(20,231,101)]" href={ed.url} target="_blank" rel="noreferrer">
                  {" "}
                  {ed.school}{" "}
                </a>
              </p>
              <h4 className="m-[1rem] text-left font-nunito text-[2rem] font-bold text-[#c2d5df]">
                {" "}
                <i>{ed.period}</i> | <i>{ed.status}</i>
              </h4>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

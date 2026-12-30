import { useState } from "react";
import Reveal from "./Reveal";
import { skills } from "../data/content";
import { asset } from "../lib/asset";

function SkillBar({ skill }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="mb-[15px] rounded-[1rem] bg-[rgba(0,0,19,0.9)] p-[10px] shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:bg-[rgba(0,0,0,0.9)] hover:shadow-[0_8px_10px_rgba(0,2,68,0.8)]">
      <div className="mt-[1rem] flex flex-col items-center gap-[1rem]">
        {!failed && skill.icon && (
          <img
            src={asset(skill.icon)}
            height={skill.h}
            width={skill.w}
            alt={`${skill.name}, Nishant Singh skill`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
        {(failed || !skill.icon) && <i className={`${skill.iconClass || "fas fa-code"} text-[4rem]`} aria-hidden="true"></i>}
        <span className="ml-[0.5rem] font-poppins text-[2rem] font-medium">{skill.name}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="min-h-[90vh] bg-gradient-to-b from-[#44037c] to-[#280079] px-[9%] py-[2rem] max-[500px]:px-[2rem]" id="skills">
      <h2 className="text-center text-[3.5rem] font-extrabold text-white">
        <i className="fas fa-laptop-code"></i> Skills & <span className="text-[rgb(220,61,241)]">Familiarity</span>
      </h2>
      <div className="mx-auto mb-[25px] mt-[5px] h-[4px] w-[280px] rounded-full bg-[#9e9e9e]"></div>

      <Reveal className="mx-auto mt-[2rem] w-[90%] rounded-[1rem] bg-[rgba(0,0,22,0.4)] p-[2rem] text-white max-[1200px]:m-0 max-[1200px]:mt-[5px] max-[1200px]:w-full max-[1200px]:p-0" delay={200}>
        <div className="grid grid-cols-6 flex-wrap gap-[1.8rem] max-[1200px]:m-[1rem] max-[1200px]:grid-cols-4 max-[1200px]:gap-[1rem] max-[1200px]:px-[0.2rem] max-[1200px]:py-[2rem] max-[1000px]:grid-cols-3 max-[700px]:grid-cols-2" id="skillsContainer">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={100 + i * 40}>
              <SkillBar skill={s} />
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

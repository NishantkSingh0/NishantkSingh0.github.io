import { useState } from "react";
import Reveal from "./Reveal";
import { skills } from "../data/content";
import { asset } from "../lib/asset";

function SkillBar({ skill }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="bar">
      <div className="info">
        {!failed && (
          <img
            src={asset(skill.icon)}
            height={skill.h}
            width={skill.w}
            alt={`${skill.name} — Nishant Singh skill`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
        {failed && <i className="fas fa-code" style={{ fontSize: "4rem" }}></i>}
        <span>{skill.name}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="heading">
        <i className="fas fa-laptop-code"></i> Skills & <span>Familiarity</span>
      </h2>
      <div className="Underline2"></div>

      <Reveal className="container" delay={200}>
        <div className="row" id="skillsContainer">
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

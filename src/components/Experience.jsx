import Reveal from "./Reveal";
import { experiences } from "../data/content";

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <h2 className="heading">
        <i className="fas fa-briefcase"></i> work <span>Experience</span>{" "}
      </h2>
      <div className="Underline2"></div>
      <Reveal className="timeline" delay={400}>
        {experiences.map((exp, i) => (
          <Reveal key={exp.org} className={`container ${exp.cls}`} delay={200 + i * 150}>
            <div className="content">
              <div className="tag">
                <h2>
                  <a href={exp.orgUrl} target="_blank" rel="noreferrer" className="organization">
                    {exp.org}
                  </a>
                  &nbsp;
                  <span>
                    <a href={exp.roleUrl} target="_blank" rel="noreferrer" className="role">
                      {exp.role}
                    </a>
                  </span>
                </h2>
                <p>{exp.period}</p>
              </div>
              <div className="desc">
                <ul>
                  {exp.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </Reveal>
    </section>
  );
}

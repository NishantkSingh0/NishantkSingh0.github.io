import Reveal from "./Reveal";
import { education } from "../data/content";
import { asset } from "../lib/asset";

export default function Education() {
  return (
    <section className="education" id="education">
      <h2 className="heading">
        <i className="fas fa-graduation-cap"></i> My <span>Education</span>
      </h2>
      <div className="Underline3"></div>
      <p className="qoute">Degrees measure credentials, but skills paint the canvas of innovation and expertise.</p>

      <div className="box-container">
        {education.map((ed, i) => (
          <Reveal key={ed.degree} className="box" delay={i * 200}>
            <div className="image">
              <img draggable="false" src={asset(ed.img)} alt={ed.alt} loading="lazy" decoding="async" />
            </div>
            <div className="content">
              <h3>{ed.degree}</h3>
              <p>
                <a href={ed.url} target="_blank" rel="noreferrer">
                  {" "}
                  {ed.school}{" "}
                </a>
              </p>
              <h4>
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

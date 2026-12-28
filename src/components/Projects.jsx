import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { projects } from "../data/content";
import { asset } from "../lib/asset";

export default function Projects() {
  return (
    <section className="work" id="work">
      <h2 className="heading">
        <i className="fas fa-database"></i> Outlined <span>Projects</span>
      </h2>
      <div className="Underline2"></div>
      <div className="box-container">
        {projects.map((p, i) => (
          <Reveal key={p.title} className="box" delay={i * 150}>
            <Tilt className="tilt-fill">
              <img draggable="false" src={asset(p.img)} alt={p.title} loading="lazy" decoding="async" />
              <div className="content">
                <div className="tag">
                  <h3>{p.title}</h3>
                </div>
                <div className="desc">
                  <p>{p.desc}</p>
                  <div className="btns">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} className="btn" target="_blank" rel="noreferrer">
                        {l.iconAfter ? (
                          <>
                            {l.label} <i className={l.icon}></i>
                          </>
                        ) : (
                          <>
                            <i className={l.icon}></i> {l.label}
                          </>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { useState } from "react";
import { certCategories, certificates } from "../data/content";

const INITIAL_COUNT = 8;

export default function Certificates() {
  const [category, setCategory] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const visible = certificates.filter((c) => category === "all" || c.category === category);
  const collapsible = visible.length > INITIAL_COUNT;
  const countFor = (id) => (id === "all" ? certificates.length : certificates.filter((c) => c.category === id).length);

  return (
    <section className="certificates" id="certificates" aria-labelledby="certificates-heading">
      <h2 className="heading" id="certificates-heading">
        <i className="fas fa-medal" aria-hidden="true"></i> My <span>Certifications</span>
      </h2>
      <div className="Underline3"></div>
      <p className="cert-intro">
        {certificates.length} verified certifications earned by Nishant Singh in Artificial Intelligence, Machine Learning,
        Large Language Models, Data Science, Cloud Computing and Software Development — from NVIDIA, IBM, Google, NPTEL
        (IIT Madras &amp; IIT Kanpur), Deloitte, BCG X, Tata, British Airways, Lloyds Banking Group and more.
      </p>

      <div className="cert-filters" role="group" aria-label="Filter certifications by category">
        {certCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={category === cat.id ? "active" : ""}
            aria-pressed={category === cat.id}
            onClick={() => {
              setCategory(cat.id);
              setExpanded(false);
            }}
          >
            {cat.label} <span className="count">{countFor(cat.id)}</span>
          </button>
        ))}
      </div>

      <ul className="cert-grid">
        {visible.map((cert, i) => (
          <li key={cert.src} className={collapsible && !expanded && i >= INITIAL_COUNT ? "is-collapsed" : ""}>
            <article className="cert-card">
              <a className="cert-thumb" href={cert.link} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                <img
                  src={`${cert.src}=w600`}
                  alt={`${cert.title} certificate issued by ${cert.issuer} to Nishant Singh`}
                  width="600"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <div className="cert-body">
                <h3>{cert.title}</h3>
                <p className="cert-issuer">
                  {cert.issuer}
                  {cert.via && <span> · {cert.via}</span>}
                </p>
                <div className="cert-meta">
                  <time>{cert.date}</time>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${cert.title} certificate`}>
                    Verify <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {collapsible && (
        <div className="cert-more">
          <button type="button" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
            {expanded ? "Show less" : `Show all ${visible.length}`}
            <i className={`fas fa-chevron-${expanded ? "up" : "down"}`} aria-hidden="true"></i>
          </button>
        </div>
      )}
    </section>
  );
}

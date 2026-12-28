import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import { researchPapers } from "../data/content";
import { asset } from "../lib/asset";

const INITIAL_COUNT = 15;

/**
 * Research papers read — built to scale to 50-100+ entries:
 * compact thumbnail grid, live filter, and show-all collapse.
 * Each card shows the paper's first page + links to arXiv.
 */
export default function ResearchInterests() {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return researchPapers;
    return researchPapers.filter(
      (p) => p.title.toLowerCase().includes(q) || p.id.includes(q)
    );
  }, [query]);

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section className="research" id="research">
      <h2 className="heading">
        <i className="fas fa-book-open"></i> Research <span>Interests</span>
      </h2>
      <div className="Underline2"></div>
      <p className="qoute">
        Aiming to read one research paper every week. <br /> Explored over
        &nbsp; <span className="text-blue-500 font-semibold">{researchPapers.length}</span>&nbsp; 
        research papers so far.
      </p>
      {researchPapers.length > INITIAL_COUNT && (
        <div className="research-filter">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Filter by title or arXiv id..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}

      <Reveal className="grid" delay={200}>
        {visible.map((paper) => (
          <a
            key={paper.id}
            className="paper"
            href={`https://arxiv.org/abs/${paper.id}`}
            target="_blank"
            rel="noreferrer"
            title={paper.title}
          >
            <div className="thumb">
              <img src={asset(paper.img)} alt={paper.title} loading="lazy" draggable="false" />
              <div className="overlay">
                <i className="fas fa-external-link-alt"></i> arXiv:{paper.id}
              </div>
            </div>
            <p>{paper.title}</p>
          </a>
        ))}
        {visible.length === 0 && <p className="no-results">No papers match "{query}"</p>}
      </Reveal>

      {filtered.length > INITIAL_COUNT && (
        <div className="research-toggle">
          <button className="btn" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show less" : `Show all ${filtered.length} papers`}
            <i className={`fas fa-chevron-${showAll ? "up" : "down"}`}></i>
          </button>
        </div>
      )}
    </section>
  );
}

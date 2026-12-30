import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import { researchPapers } from "../data/content";
import { asset } from "../lib/asset";

const INITIAL_COUNT = 15;

/**
 * Research papers read, built to scale to 50-100+ entries:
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
    <section className="min-h-[80vh] bg-gradient-to-b from-[#1a1a2e] to-[#0f0f23] px-[9%] py-[2rem] max-[500px]:px-[2rem]" id="research">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(235,215,215)]">
        <i className="fas fa-book-open"></i> Research <span className="text-[#e25555]">Interests</span>
      </h2>
      <div className="mx-auto mb-[25px] mt-[5px] h-[4px] w-[280px] rounded-full bg-[#9e9e9e]"></div>
      <p className="mt-[0.5rem] text-center font-nunito text-[1.5rem] font-bold text-white">
        Aiming to read one research paper every week. <br /> Explored over
        &nbsp; <span className="font-semibold text-blue-500">{researchPapers.length}</span>&nbsp;
        research papers so far.
      </p>
      {researchPapers.length > INITIAL_COUNT && (
        <div className="mx-auto mt-[2rem] flex max-w-[480px] items-center rounded-[4rem] border border-white/15 bg-white/[0.08] px-[1.6rem] py-[0.6rem]">
          <i className="fas fa-search mr-[1rem] text-[1.4rem] text-[#9aa5ce]"></i>
          <input
            type="text"
            className="flex-1 bg-transparent font-nunito text-[1.5rem] text-[#e8eaf6] outline-none placeholder:text-[#6f7898]"
            placeholder="Filter by title or arXiv id..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}

      <Reveal className="mx-auto mt-[2.5rem] grid w-[92%] grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-[1.6rem] max-[700px]:w-[96%] max-[700px]:grid-cols-[repeat(auto-fill,minmax(110px,1fr))] max-[700px]:gap-[1.2rem]" delay={200}>
        {visible.map((paper) => (
          <a
            key={paper.id}
            className="flex cursor-pointer flex-col"
            href={`https://arxiv.org/abs/${paper.id}`}
            target="_blank"
            rel="noreferrer"
            title={paper.title}
          >
            <div className="group relative aspect-[0.78] overflow-hidden rounded-[0.6rem] border border-white/10 bg-[#1e1e1e] shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_10px_22px_rgba(0,0,0,0.5)]">
              <img className="block size-full object-cover object-top" src={asset(paper.img)} alt={paper.title} loading="lazy" draggable="false" />
              <div className="absolute inset-0 flex items-center justify-center gap-[0.6rem] bg-[rgba(12,86,196,0.82)] text-[1.3rem] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                <i className="fas fa-external-link-alt"></i> arXiv:{paper.id}
              </div>
            </div>
            <p className="mt-[0.8rem] line-clamp-2 text-center font-nunito text-[1.25rem] font-semibold leading-[1.35] text-[#c9d1e8] hover:text-white max-[700px]:text-[1.1rem]">{paper.title}</p>
          </a>
        ))}
        {visible.length === 0 && <p className="col-span-full py-[3rem] text-center text-[1.6rem] text-[#9aa5ce]">No papers match "{query}"</p>}
      </Reveal>

      {filtered.length > INITIAL_COUNT && (
        <div className="mt-[2.5rem] flex justify-center">
          <button className="cursor-pointer rounded-[4rem] bg-[#0c56c4] px-[3rem] py-[1.6rem] font-nunito text-[1.6rem] font-bold text-white shadow-[0_5px_14px_rgba(12,86,196,0.45)] hover:bg-[#0a48a5]" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show less" : `Show all ${filtered.length} papers`}
            <i className={`fas fa-chevron-${showAll ? "up" : "down"} ml-[0.6rem] text-[1.3rem] transition-transform`}></i>
          </button>
        </div>
      )}
    </section>
  );
}

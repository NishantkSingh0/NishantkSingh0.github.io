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
    <section className="bg-[#121212] px-[9%] py-[2rem] text-white max-[500px]:px-[2rem]" id="certificates" aria-labelledby="certificates-heading">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(235,215,215)]" id="certificates-heading">
        <i className="fas fa-medal" aria-hidden="true"></i> My <span className="text-[#0f8adb]">Certifications</span>
      </h2>
      <div className="mx-auto mb-[18px] mt-[5px] h-[4px] w-[230px] rounded-full bg-[#9e9e9e]"></div>
      <p className="mx-auto mb-[2.5rem] max-w-[80rem] text-center font-nunito text-[1.5rem] leading-[1.6] text-[#b3b3b3]">
        {certificates.length} verified certifications earned by Nishant Singh in Artificial Intelligence, Machine Learning,
        Large Language Models, Data Science, Cloud Computing and Software Development, from NVIDIA, IBM, Google, NPTEL
        (IIT Madras &amp; IIT Kanpur), Deloitte, BCG X, Tata, British Airways, Lloyds Banking Group and more.
      </p>

      <div className="mb-[3rem] flex flex-wrap justify-center gap-[1rem]" role="group" aria-label="Filter certifications by category">
        {certCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`cursor-pointer rounded-full border px-[1.6rem] py-[0.7rem] font-poppins text-[1.35rem] transition-colors hover:border-[#0f8adb] hover:text-white ${category === cat.id ? "border-[#0f8adb] bg-[#0f8adb] text-white" : "border-[#333] bg-[#1e1e1e] text-[#d0d0d0]"}`}
            aria-pressed={category === cat.id}
            onClick={() => {
              setCategory(cat.id);
              setExpanded(false);
            }}
          >
            {cat.label} <span className="ml-[0.4rem] text-[1.1rem] opacity-75">{countFor(cat.id)}</span>
          </button>
        ))}
      </div>

      <ul className="mx-auto grid max-w-[120rem] list-none grid-cols-[repeat(auto-fill,minmax(24rem,1fr))] gap-[2rem] p-0 max-[570px]:grid-cols-2 max-[570px]:gap-[1.2rem]">
        {visible.map((cert, i) => (
          <li key={cert.src} className={collapsible && !expanded && i >= INITIAL_COUNT ? "hidden" : ""}>
            <article className="flex h-full flex-col overflow-hidden rounded-[1rem] border border-[#2c2c2c] bg-[#1b1b1b] transition duration-300 hover:-translate-y-1 hover:border-[#0f8adb] hover:shadow-[0_10px_24px_rgba(15,138,219,0.15)]">
              <a className="group block aspect-[4/3] overflow-hidden bg-[#f4f4f4]" href={cert.link} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                <img
                  className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                  src={`${cert.src}=w600`}
                  alt={`${cert.title} certificate issued by ${cert.issuer} to Nishant Singh`}
                  width="600"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <div className="flex flex-1 flex-col gap-[0.6rem] p-[1.4rem] pb-[1.6rem] max-[570px]:px-[1.1rem] max-[570px]:py-[1rem]">
                <h3 className="font-poppins text-[1.55rem] font-semibold leading-[1.35] text-[#f0f0f0] max-[570px]:text-[1.35rem]">{cert.title}</h3>
                <p className="font-nunito text-[1.35rem] font-bold text-[#4fb3f6] max-[570px]:text-[1.15rem]">
                  {cert.issuer}
                  {cert.via && <span className="font-semibold text-[#9e9e9e]"> · {cert.via}</span>}
                </p>
                <div className="mt-auto flex items-center justify-between pt-[0.8rem] text-[1.25rem] text-[#9e9e9e] max-[570px]:text-[1.15rem]">
                  <time>{cert.date}</time>
                  <a className="font-semibold text-[#d0d0d0] hover:text-[#0f8adb]" href={cert.link} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${cert.title} certificate`}>
                    Verify <i className="fas fa-external-link-alt ml-[0.3rem] text-[1rem]" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {collapsible && (
        <div className="mt-[3rem] flex justify-center">
          <button className="inline-flex cursor-pointer items-center gap-[0.8rem] rounded-full border border-[#0f8adb] bg-transparent px-[2.4rem] py-[0.9rem] font-poppins text-[1.4rem] text-white hover:bg-[#0f8adb]" type="button" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
            {expanded ? "Show less" : `Show all ${visible.length}`}
            <i className={`fas fa-chevron-${expanded ? "up" : "down"}`} aria-hidden="true"></i>
          </button>
        </div>
      )}
    </section>
  );
}

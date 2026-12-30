import Reveal from "./Reveal";
import { experiences } from "../data/content";
import { asset } from "../lib/asset";

const markerImages = {
  ATG: "Images/ATG.png",
  HU: "Images/HU logo.jpeg",
  OaknOre: "Images/oaknore.png",
  OT: "Images/OnleiTech.jpg",
  ROVO: "Images/ROVO.png",
};

export default function Experience() {
  return (
    <section className="min-h-[80vh] bg-gradient-to-b from-[#24024b] to-[#310266] px-[9%] py-[2rem] max-[700px]:min-h-screen max-[500px]:px-[2rem]" id="experience">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(235,215,215)]">
        <i className="fas fa-briefcase"></i> work <span className="text-[#06b14d]">Experience</span>{" "}
      </h2>
      <div className="mx-auto mb-[25px] mt-[5px] h-[4px] w-[280px] rounded-full bg-[#9e9e9e]"></div>
      <Reveal className="relative mx-auto mt-0 max-w-[1500px] max-[700px]:mt-[2rem]" delay={400}>
        <div className="absolute bottom-0 left-1/2 top-0 z-0 w-[6px] rounded-[8px] bg-[#5a27e6] max-[700px]:left-[31px]"></div>
        {experiences.map((exp, i) => (
          <Reveal
            key={exp.org}
            className={`relative z-[1] w-1/2 bg-inherit px-[40px] ${exp.cls.startsWith("right") ? "left-1/2" : "left-0"} max-[700px]:left-0 max-[700px]:w-full max-[700px]:px-[0.5rem] max-[700px]:py-[10px] max-[700px]:pl-[8rem]`}
            delay={200 + i * 150}
          >
            <div className="relative rounded-[12px] bg-[#3b3d3f]">
              <span className={`absolute top-[15px] z-[2] size-[30px] rounded-full border-[4px] border-[#ff6f00] bg-[#dfdfdf] bg-cover bg-center max-[700px]:left-[15px] max-[700px]:right-auto ${exp.cls.startsWith("right") ? "left-[-16px]" : "right-[-22px]"}`}>
                <img className="size-full rounded-full object-cover" src={asset(markerImages[exp.cls.split(" ")[1]])} alt="" aria-hidden="true" />
              </span>
              <span className={`absolute top-[22px] z-[1] h-0 w-0 border-y-[10px] border-y-transparent max-[700px]:left-[61px] max-[700px]:right-auto max-[700px]:border-r-[10px] max-[700px]:border-r-[#3b3d3f] max-[700px]:border-l-0 ${exp.cls.startsWith("right") ? "left-[30px] border-r-[10px] border-r-[#3b3d3f]" : "right-[30px] border-l-[10px] border-l-[#3b3d3f]"}`}></span>
              <div>
                <div className="pb-[0.8rem] pl-[1.5rem] pt-[1.5rem] text-[1.3rem]">
                  <h2 className="max-[1100px]:text-[1.4rem]">
                    <a href={exp.orgUrl} target="_blank" rel="noreferrer" className="text-[1.65rem] font-semibold text-[#f8ab47]">
                      {exp.org}
                    </a>
                    &nbsp;
                    <span className="max-[700px]:text-[1.3rem]">
                      <a href={exp.roleUrl} target="_blank" rel="noreferrer" className="pt-[1.5rem] text-[1.3rem] text-[#d2bdee] max-[1100px]:block max-[1100px]:pt-0">
                        {exp.role}
                      </a>
                    </span>
                  </h2>
                  <p className="text-[1.3rem] font-medium text-[#b8d9e9]">{exp.period}</p>
                </div>
                <div className="mb-[1rem] ml-[3rem]">
                  <ul className="list-disc text-[1.2rem] text-[#b0bec5]">
                    {exp.points.map((pt, j) => (
                      <li className="normal-case" key={j}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </Reveal>
    </section>
  );
}

import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { projects } from "../data/content";
import { asset } from "../lib/asset";

const projectTopics = [
  { label: "PyTorch", logo: "/Images/Pytorch.png" },
  { label: "TensorFlow", icon: "fas fa-cubes", color: "text-orange-300" },
  { label: "CNN", logo: "/Images/CNN.jfif" },
  { label: "Transformers", logo: "/Images/Transformer.jfif" },
  { label: "LoRA", logo: "/Images/LoRA.png" },
  { label: "Tokenizers (BPE, WordPiece)", icon: "fas fa-cut", color: "text-violet-300" },
  { label: "Embeddings", logo: "/Images/GloVe.png" },
  { label: "RAG", logo: "/Images/RAG (NVIDIA).png" },
  { label: "OpenCV", logo: "/Images/OpenCV.png" },
  { label: "U-Net", icon: "fas fa-project-diagram", color: "text-cyan-300" },
  { label: "ResNet", icon: "fas fa-brain", color: "text-rose-300" },
  { label: "VGG", icon: "fas fa-brain", color: "text-fuchsia-300" },
  { label: "YOLO", icon: "fas fa-eye", color: "text-amber-300" },
  { label: "ViT", logo: "/Images/VIT.jfif" },
  { label: "NumPy", logo: "/Images/Numpy.png" },
  { label: "Pandas", logo: "/Images/Pandas.png" },
];

export default function Projects() {
  return (
    <section className="min-h-[30vh] bg-gradient-to-b from-[#151547] to-[#010135] px-[9%] py-[2rem] max-[500px]:px-[2rem]" id="work">
      <h2 className="text-center text-[3.5rem] font-extrabold text-white">
        <i className="fas fa-database"></i> Outlined <span className="text-[rgb(194,175,7)]">Projects</span>
      </h2>
      <div className="mx-auto mb-[25px] mt-[5px] h-[4px] w-[280px] rounded-full bg-[#9e9e9e]"></div>
      <p className="mx-auto mb-[2.5rem] max-w-[120rem] text-center font-nunito text-[1.5rem] font-semibold leading-relaxed text-[#c9d1e8] normal-case" aria-label="Project technologies">
        {projectTopics.map((topic, index) => (
          <span className="inline-flex items-center whitespace-nowrap" key={topic.label}>
            {index > 0 && <span className="mx-[0.7rem] text-[#9e9e9e]" aria-hidden="true">·</span>}
            {topic.logo ? (
              <img className="mr-[0.6rem] size-[2rem] object-contain" src={asset(topic.logo)} alt="" aria-hidden="true" />
            ) : (
              <i className={`${topic.icon} mr-[0.6rem] text-[1.6rem] ${topic.color}`} aria-hidden="true"></i>
            )}
            {topic.label}
          </span>
        ))}
      </p>
      <div className="m-[2rem] flex flex-wrap gap-[1.5rem]">
        {projects.map((p, i) => (
          <Reveal key={p.title} className="group relative h-[30rem] flex-[1_1_30rem] overflow-hidden rounded-[0.5rem] shadow-[0_0.5rem_1rem_rgba(0,0,0,0.1)]" delay={i * 150}>
            <Tilt className="h-full w-full">
              <img className="h-full w-full object-cover opacity-[0.85]" draggable="false" src={asset(p.img)} alt={p.title} loading="lazy" decoding="async" />
              <div className="absolute left-0 top-[85%] flex h-full w-full flex-col bg-[rgb(61,86,226)] transition-[top] duration-300 group-hover:top-[25%]">
                <div className="flex h-[4.5rem] w-full flex-row items-center justify-between bg-[#2323b6] pl-[1rem] text-white">
                  <h3 className="text-[2rem]">{p.title}</h3>
                </div>
                <div className="m-[2rem] flex flex-col justify-center">
                  <p className="text-[1.5rem] text-[#dbeff8]">{p.desc}</p>
                  <div className="mt-[2rem] flex w-full justify-between">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} className="mr-[2rem] inline rounded-[0.5rem] bg-[#0c0c0c] px-[2.5rem] py-[1.5rem] text-[1.5rem] leading-none text-white hover:bg-[#da0416]" target="_blank" rel="noreferrer">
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

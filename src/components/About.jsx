import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { asset } from "../lib/asset";

export default function About() {
  return (
    <section className="min-h-screen bg-[#34383b] px-[9%] py-[2rem] max-[500px]:px-[2rem]" id="about">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(235,215,215)]">
        <i className="fas fa-user-alt"></i> About <span className="text-[rgb(224,119,20)]">Me</span>
      </h2>
      <div className="mx-auto mb-[20px] mt-[5px] h-[4px] w-[150px] rounded-full bg-[#9e9e9e]"></div>

      <div className="flex flex-row flex-wrap gap-[2rem] p-[4rem] max-[650px]:mb-[7rem] max-[650px]:p-[0.5rem]">
        <div className="flex-[1_1_35rem] text-center max-[650px]:mt-[2rem]">
          <Tilt className="inline-block">
            <img className="m-[1rem] h-[350px] w-[450px] cursor-pointer rounded-[5%] opacity-90 shadow-[0_5px_10px_rgba(0,0,0,0.6)] max-[650px]:mx-auto max-[550px]:h-[240px] max-[550px]:w-[306px]" draggable="false" src={asset("Images/proffessional.webp")} alt="Nishant Singh, Data Scientist and AI Engineer" loading="lazy" decoding="async" />
          </Tilt>
        </div>

        <div className="flex-[1_1_45rem] p-[3rem] max-[650px]:p-[1rem]">
          <Reveal delay={200}>
            <h3 className="text-[2.5rem] text-[#e0e0e0]">Nishant Singh</h3>
          </Reveal>
          <Reveal delay={200}>
            <span className="mt-[1rem] text-[1.4rem] font-semibold text-[#b3b3b3]">AI Engineer | ML/DL Researcher </span>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-[1.5rem] font-nunito text-[1.5rem] font-semibold text-[#d4d9f5]">
              <i>
                Passionate about building intelligent, production-ready AI systems with a strong focus on Deep Learning. 
                Experienced across Computer Vision, Transformers, GANs, VAEs, and Retrieval-Augmented Generation (RAG). 
                Skilled in designing models from scratch and fine-tuning architectures such as BERT, T5, YOLO, VGG, 
                ResNet, R-CNN, and U-Net. Proficient in core machine learning methodologies and modern NLP frameworks 
                including LangChain, Transformers, and LangGraph. Experienced in deploying scalable AI applications 
                using Flask, Gradio, and Streamlit. My end-to-end projects on GitHub and Kaggle demonstrate practical, 
                real-world AI solutions.
              </i>
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex flex-wrap items-center justify-between font-nunito font-semibold text-[#b3b3b3] max-[650px]:gap-0">
              <div>
                <p className="px-[10px] py-0 text-[1.5rem]">
                  <i className="fas fa-envelope"></i> <span>:</span>{" "}
                  <a className="normal-case text-[#c9c6c6] hover:underline" href="mailto:nishantsingh.talk@gmail.com" target="_blank" rel="noreferrer">
                    nishantsingh.talk@gmail.com
                  </a>
                </p>
                <p className="px-[10px] py-0 text-[1.5rem]">
                  <i className="fas fa-terminal"></i>
                  <span> :</span>{" "}
                  <a className="normal-case text-[#c9c6c6] hover:underline" href="https://www.oaknore.in/" target="_blank" rel="noreferrer">
                    At Work
                  </a>
                </p>
              </div>
              <div>
                <p className="px-[10px] py-0 text-[1.5rem]">
                  <i className="fas fa-globe"></i> <span>:</span>{" "}
                  <a className="normal-case text-[#c9c6c6] hover:underline" href="https://share.google/XuHhPLennopPulJko" target="_blank" rel="noreferrer">
                    Noida (UTTARPRADESH)
                  </a>
                </p>
                <p className="px-[10px] py-0 text-[1.5rem]">
                  <i className="fas fa-user-circle"> </i> <span>:</span>{" "}
                  <a className="normal-case text-[#c9c6c6] hover:underline" href="#" target="_blank" rel="noreferrer">
                    21 years
                  </a>{" "}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex items-center justify-between">
            <Reveal delay={200} className="mt-[6rem]">
              <a
                href="https://drive.google.com/drive/folders/11sXnbYaJclztz4Nij-nnEKrUQdsyVwPj?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="rounded-[3em] bg-[#048f3e] px-[3rem] py-[1.9rem] font-nunito text-white shadow-[0_5px_18px_rgba(5,126,41,0.6)]"
              >
                <span className="text-[1.8rem] font-semibold tracking-[0.1rem]">Resume</span>
                <i className="fas fa-chevron-right ml-[0.3rem] text-[1.2rem] transition-transform hover:translate-x-[5px]"></i>
              </a>
            </Reveal>
            <Reveal delay={200} className="mt-[6rem]">
              <a
                href="https://drive.google.com/drive/folders/1oq09OjOj1CAEjD_lnrXS0fsRQyOEh5kj?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="rounded-[3em] bg-[#048f3e] px-[3rem] py-[1.9rem] font-nunito text-white shadow-[0_5px_18px_rgba(5,126,41,0.6)]"
              >
                <span className="text-[1.8rem] font-semibold tracking-[0.1rem]">Certificate</span>
                <i className="fas fa-chevron-right ml-[0.3rem] text-[1.2rem] transition-transform hover:translate-x-[5px]"></i>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

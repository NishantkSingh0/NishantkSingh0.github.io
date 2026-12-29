import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { asset } from "../lib/asset";

export default function About() {
  return (
    <section className="about" id="about">
      <h2 className="heading">
        <i className="fas fa-user-alt"></i> About <span>Me</span>
      </h2>
      <div className="Underline"></div>

      <div className="row">
        <div className="image">
          <Tilt>
            <img draggable="false" src={asset("Images/proffessional.webp")} alt="Nishant Singh — Data Scientist and AI Engineer" loading="lazy" decoding="async" />
          </Tilt>
        </div>

        <div className="content">
          <Reveal delay={200}>
            <h3>Nishant Singh</h3>
          </Reveal>
          <Reveal delay={200}>
            <span className="tag">AI Engineer | ML/DL Researcher </span>
          </Reveal>
          <Reveal delay={200}>
            <p className="Para">
              <i>
                Passionate about building intelligent, production-ready AI systems with a strong focus on Deep Learning. &nbsp;
                Experienced across Computer Vision, Transformers, GANs, VAEs, and Retrieval-Augmented Generation (RAG). &nbsp;
                Skilled in designing models from scratch and fine-tuning architectures such as BERT, T5, YOLO, VGG, &nbsp;
                ResNet, R-CNN, and U-Net. Proficient in core machine learning methodologies and modern NLP frameworks &nbsp;
                including LangChain, Transformers, and LangGraph. Experienced in deploying scalable AI applications &nbsp;
                using Flask, Gradio, and Streamlit. My end-to-end projects on GitHub and Kaggle demonstrate practical, &nbsp;
                real-world AI solutions.
              </i>
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="box-container">
              <div className="box">
                <p>
                  <i className="fas fa-envelope"></i> <span>:</span>{" "}
                  <a href="mailto:nishantsingh.talk@gmail.com" target="_blank" rel="noreferrer">
                    nishantsingh.talk@gmail.com
                  </a>
                </p>
                <p>
                  <i className="fas fa-terminal"></i>
                  <span> :</span>{" "}
                  <a href="https://www.oaknore.in/" target="_blank" rel="noreferrer">
                    At Work
                  </a>
                </p>
              </div>
              <div className="box">
                <p>
                  <i className="fas fa-globe"></i> <span>:</span>{" "}
                  <a href="https://share.google/XuHhPLennopPulJko" target="_blank" rel="noreferrer">
                    Noida (UTTARPRADESH)
                  </a>
                </p>
                <p>
                  <i className="fas fa-user-circle"> </i> <span>:</span>{" "}
                  <a href="#" target="_blank" rel="noreferrer">
                    21 years
                  </a>{" "}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="AboutBut">
            <Reveal delay={200} className="Btn">
              <a
                href="https://drive.google.com/drive/folders/11sXnbYaJclztz4Nij-nnEKrUQdsyVwPj?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                <span>Resume</span>
                <i className="fas fa-chevron-right"></i>
              </a>
            </Reveal>
            <Reveal delay={200} className="Btn">
              <a
                href="https://drive.google.com/drive/folders/1oq09OjOj1CAEjD_lnrXS0fsRQyOEh5kj?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                <span>Certificate</span>
                <i className="fas fa-chevron-right"></i>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

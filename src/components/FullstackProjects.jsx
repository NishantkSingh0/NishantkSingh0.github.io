import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { fullstackProjects } from "../data/content";
import { asset } from "../lib/asset";

const fullstackFocus = [
  { label: "Rate limiting", icon: "fas fa-stopwatch", color: "text-amber-300" },
  { label: "SSL", icon: "fas fa-lock", color: "text-emerald-300" },
  { label: "Multi-threaded Go", monogram: "Go", color: "bg-[#00add8]" },
  { label: "Redis", icon: "fas fa-database", color: "text-red-400" },
  { label: "PGSQL", icon: "fas fa-database", color: "text-sky-300" },
  { label: "Django", logo: "/Images/Django.png" },
  { label: "React", logo: "/Images/React.png" },
  { label: "Tailwind", icon: "fas fa-wind", color: "text-cyan-300" },
  { label: "JWT", icon: "fas fa-key", color: "text-yellow-300" },
  { label: "GAuth", icon: "fab fa-google", color: "text-white" },
  { label: "Platform management", icon: "fas fa-server", color: "text-violet-300" },
];

function FullstackProjectCard({ project, index }) {
  const images = project.images ?? [];
  const imageCount = images.length;

  const [trackPosition, setTrackPosition] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  // Clone last and first images for seamless infinite looping
  const slides = imageCount
    ? [
        { src: images[imageCount - 1], key: "clone-previous" },
        ...images.map((src, slideIndex) => ({
          src,
          key: `image-${slideIndex}`,
        })),
        { src: images[0], key: "clone-next" },
      ]
    : [];

  // Automatic sliding
  useEffect(() => {
    if (imageCount < 2) return undefined;

    const interval = window.setInterval(() => {
      setTrackPosition((current) => current + 1);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [imageCount]);

  // Re-enable transition after instant position reset
  useEffect(() => {
    if (transitionEnabled) return undefined;

    let frame1;
    let frame2;

    frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame1);
      window.cancelAnimationFrame(frame2);
    };
  }, [transitionEnabled]);

  // Manual navigation
  const changeImage = (direction) => {
    if (!transitionEnabled || imageCount < 2) return;

    setTrackPosition((current) => current + direction);
  };

  // Seamless infinite loop reset
  const handleTransitionEnd = (event) => {
    if (event.propertyName !== "transform") return;

    if (trackPosition === 0) {
      setTransitionEnabled(false);
      setTrackPosition(imageCount);
    } else if (trackPosition === imageCount + 1) {
      setTransitionEnabled(false);
      setTrackPosition(1);
    }
  };

  return (
    <Reveal
      className={`relative h-[30rem] flex-[1_1_30rem] overflow-hidden rounded-[0.5rem] shadow-[0_0.5rem_1rem_rgba(0,0,0,0.1)] ${project.gradientClass}`}
      delay={index * 150}
    >
      {/* IMAGE SLIDER */}
      <div className="absolute inset-0 overflow-hidden">
        {imageCount > 0 && (
          <div
            className={`absolute inset-y-0 left-0 flex h-full ${
              transitionEnabled
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
            style={{
              width: `${slides.length * 100}%`,
              transform: `translateX(-${
                (trackPosition * 100) / slides.length
              }%)`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {slides.map((slide, slideIndex) => (
              <img
                key={slide.key}
                className="h-full shrink-0 object-cover"
                style={{ width: `${100 / slides.length}%` }}
                src={asset(slide.src)}
                alt={
                  slideIndex > 0 && slideIndex <= imageCount
                    ? `${project.name} preview ${slideIndex}`
                    : ""
                }
                aria-hidden={slideIndex !== trackPosition}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        )}

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-[2rem] pb-[2rem] pt-[5rem] text-white">
          <p className="mt-[0.5rem] font-nunito text-[1.4rem] normal-case">
            {project.tag}
          </p>
        </div>
      </div>

      {/* SLIDER NAVIGATION */}
      {imageCount > 1 && (
        <div className="absolute inset-x-0 top-[0.7rem] z-20 flex justify-between px-[1rem]">
          <button
            disabled={!transitionEnabled}
            className="flex size-[3rem] items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85 disabled:opacity-50"
            type="button"
            aria-label={`Previous ${project.name} image`}
            onClick={() => changeImage(-1)}
          >
            <i className="fas fa-chevron-left" aria-hidden="true"></i>
          </button>

          <button
            disabled={!transitionEnabled}
            className="flex size-[3rem] items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85 disabled:opacity-50"
            type="button"
            aria-label={`Next ${project.name} image`}
            onClick={() => changeImage(1)}
          >
            <i className="fas fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      )}

      {/* PROJECT DETAILS HOVER PANEL */}
      <div className="group/preview absolute inset-x-0 bottom-0 top-[5rem]">
        <div className="absolute left-0 top-[calc(100%-4.5rem)] z-10 flex h-[calc(100%+5rem)] w-full flex-col bg-[#232b50]/95 text-white transition-[top] duration-300 ease-out group-hover/preview:top-0">

          {/* PROJECT TITLE */}
          <div className="flex min-h-[4.5rem] items-center bg-[#2323b6]/90 px-[1.5rem]">
            <h3 className="text-[1.9rem] font-semibold">
              {project.name}
            </h3>
          </div>

          {/* PROJECT DESCRIPTION AND BUTTONS */}
          <div className="flex flex-1 flex-col justify-start gap-[1rem] p-[1.5rem]">
            <div>
              <p className="font-nunito text-[1.3rem] font-semibold text-[#dbeff8] normal-case">
                {project.tag}
              </p>

              <p className="mt-[0.8rem] font-nunito text-[1.35rem] leading-[1.35] text-[#e5e7eb] normal-case">
                {project.about}
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-[1rem]">
              <a
                className="flex-1 rounded-[0.5rem] bg-[#0c0c0c] px-[1rem] py-[1.3rem] text-center text-[1.4rem] leading-none text-white hover:bg-[#da0416]"
                href={project.navigateUrl}
                target="_blank"
                rel="noreferrer"
              >
                Navigate
              </a>

              <button
                className="flex-1 cursor-not-allowed rounded-[0.5rem] bg-[#0c0c0c]/70 px-[1rem] py-[1.3rem] text-center text-[1.4rem] leading-none text-white/70"
                type="button"
                disabled
                title={`GitHub URL: ${project.githubUrl}`}
              >
                GitHub{" "}
                <span className="text-[1.1rem]">
                  · {project.githubUrl}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function FullstackProjects() {
  return (
    <section
      className="min-h-[30vh] bg-gradient-to-b from-[#151547] to-[#010135] px-[9%] py-[2rem] max-[500px]:px-[2rem]"
      id="fullstack-projects"
      aria-labelledby="fullstack-projects-heading"
    >
      {/* SECTION HEADING */}
      <h2
        className="text-center text-[3.5rem] font-extrabold text-white"
        id="fullstack-projects-heading"
      >
        Fullstack{" "}
        <span className="text-[rgb(194,175,7)]">
          Projects
        </span>
      </h2>

      <div className="mx-auto mb-[18px] mt-[5px] h-[4px] w-[280px] rounded-full bg-[#9e9e9e]"></div>

      {/* TECHNOLOGY STACK */}
      <p className="mx-auto mb-[2.5rem] max-w-[100rem] text-center font-nunito text-[1.5rem] font-semibold leading-relaxed text-[#c9d1e8] normal-case">
        {fullstackFocus.map((topic, index) => (
          <span
            className="inline-flex items-center whitespace-nowrap"
            key={topic.label}
          >
            {index > 0 && (
              <span
                className="mx-[0.7rem] text-[#9e9e9e]"
                aria-hidden="true"
              >
                ·
              </span>
            )}

            {topic.logo ? (
              <img
                className="mr-[0.6rem] size-[2rem] object-contain"
                src={asset(topic.logo)}
                alt=""
                aria-hidden="true"
              />
            ) : topic.monogram ? (
              <span
                className={`mr-[0.6rem] inline-flex size-[2rem] items-center justify-center rounded-full text-[1rem] font-bold text-white ${topic.color}`}
                aria-hidden="true"
              >
                {topic.monogram}
              </span>
            ) : (
              <i
                className={`${topic.icon} mr-[0.6rem] text-[1.6rem] ${topic.color}`}
                aria-hidden="true"
              ></i>
            )}

            {topic.label}
          </span>
        ))}
      </p>

      {/* PROJECT CARDS */}
      <div className="m-[2rem] flex flex-wrap gap-[1.5rem]">
        {fullstackProjects.map((project, index) => (
          <FullstackProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}


"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const services = [
  {
    number: "01",
    category: "BRAND & IDENTITY",
    title: "Brand Identity Design",
    description:
      "Creating unique brand identities that communicate your business values and make your brand memorable.",
    tags: ["Logo Design", "Brand Identity", "Visual Guidelines"],
  },
  {
    number: "02",
    category: "SOCIAL MEDIA DESIGN",
    title: "Social Media Design",
    description:
      "Designing attractive social media content that captures attention and helps brands connect with their audience.",
    tags: ["Social Posts", "Ad Creatives", "Campaign Design"],
  },
  {
    number: "03",
    category: "UI/UX DESIGN",
    title: "UI/UX Design",
    description:
      "Designing clean and user-friendly digital experiences for websites and mobile applications.",
    tags: ["Website UI", "Mobile App UI", "Prototyping"],
  },
  {
    number: "04",
    category: "DIGITAL DESIGN",
    title: "Digital & Web Design",
    description:
      "Turning ideas into modern digital experiences through thoughtful layouts and creative visual solutions.",
    tags: ["Landing Pages", "Web Design", "Creative Assets"],
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.min(
      services.length - 1,
      Math.floor(progress * services.length)
    );

    setActiveIndex(index);
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative"
      style={{ height: `${services.length * 100}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">

          {/* Heading */}
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-primary">
                WHAT I DO
              </p>

              <h2 className="text-3xl font-black tracking-tight text-heading sm:text-4xl lg:text-5xl">
                My Services<span className="text-primary">.</span>
              </h2>
            </div>

            <p className="hidden max-w-xs text-right text-sm leading-6 text-paragraph sm:block">
              Creative solutions to help your brand grow and stand out.
            </p>
          </div>

          {/* Cards */}
          <div className="relative h-[420px] sm:h-[390px] lg:h-[360px]">
            {services.map((service, index) => {
              const distance = index - activeIndex;

              return (
                <motion.div
                  key={service.number}
                  initial={false}
                  animate={{
                    y: distance < 0 ? -100 : distance * 35,
                    opacity:
                      distance < 0 ? 0 : distance === 0 ? 1 : 0.35,
                    scale: distance === 0 ? 1 : 0.98,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: services.length - index,
                    pointerEvents: distance === 0 ? "auto" : "none",
                  }}
                  className="absolute inset-0"
                >
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-card p-6 shadow-xl shadow-black/5 sm:p-10 lg:p-12">

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[2px] text-primary">
                        {service.category}
                      </span>

                      <span className="text-sm font-bold text-paragraph">
                        {service.number} / 04
                      </span>
                    </div>

                    <div className="max-w-3xl">
                      <h3 className="text-3xl font-black tracking-tight text-heading sm:text-5xl lg:text-6xl">
                        {service.title}
                      </h3>

                      <p className="mt-5 max-w-xl text-sm leading-7 text-paragraph sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-muted px-4 py-2 text-xs font-medium text-paragraph"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Progress */}
          <div className="mt-7 flex items-center justify-between">
            <div className="flex gap-2">
              {services.map((service, index) => (
                <span
                  key={service.number}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "w-10 bg-primary"
                      : "w-3 bg-primary/20"
                  }`}
                />
              ))}
            </div>

            <span className="text-xs font-bold tracking-widest text-paragraph">
              {String(activeIndex + 1).padStart(2, "0")} / 04
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiBriefcase, FiCheckCircle } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper";
import { experiences } from "../data/portfolioData";
import {
  fadeUpVariant,
  maskRevealVariant,
  slideSideVariant,
  easeCinematic,
} from "../utils/motion";

const Experience = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <SectionWrapper id="experience">
      <div className="border-t border-white/[0.06] pt-8 sm:pt-12 md:pt-16">
        <div className="max-w-3xl">
          <motion.span
            variants={fadeUpVariant(0)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#397BFF]"
          >
            Experience
          </motion.span>
          <div className="mt-3 overflow-hidden">
            <motion.h2
              variants={maskRevealVariant(0.08)}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Where I&apos;ve Worked &amp; Built
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUpVariant(0.16)}
            className="mt-4 text-base text-[#A1A1AA] sm:text-lg"
          >
            A timeline of my professional roles, technical responsibilities, and
            key contributions.
          </motion.p>
        </div>

        {/* Scroll-Drawn Timeline Layout */}
        <div ref={timelineRef} className="relative mt-8 space-y-6 pl-6 sm:mt-14 sm:space-y-8 sm:pl-10">
          {/* Background static rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10 sm:left-[11px]"
          />
          {/* Animated scroll-progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-[#397BFF] via-[#397BFF]/70 to-transparent sm:left-[11px]"
          />

          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              variants={slideSideVariant("left", 0.08 * index)}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.25, ease: easeCinematic }}
              className="relative rounded-2xl border border-white/[0.08] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#397BFF]/35 sm:p-8"
            >
              {/* Timeline Node with subtle pulse */}
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#397BFF] bg-[#080808] sm:-left-[35px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" />
              </span>

              <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#397BFF]">
                    <FiBriefcase size={13} />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-col sm:items-end">
                  <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-[#080808] px-3.5 py-1 text-xs font-medium text-white">
                    {exp.duration}
                  </span>
                  <span className="mt-1.5 text-xs text-[#A1A1AA]">
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {exp.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {exp.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#397BFF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    Key Contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {exp.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                      >
                        <FiCheckCircle
                          size={15}
                          className="mt-0.5 shrink-0 text-[#397BFF]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Used */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-[#080808] px-3 py-1 text-xs font-medium text-[#A1A1AA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;

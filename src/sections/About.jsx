import { motion } from "framer-motion";
import { FiCode, FiCpu, FiCheckCircle } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper";
import { aboutData, profile } from "../data/portfolioData";
import {
  fadeUpVariant,
  maskRevealVariant,
  slideSideVariant,
  easeCinematic,
} from "../utils/motion";

const highlightIcons = [FiCode, FiCpu];

const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="border-t border-white/[0.06] pt-8 sm:pt-12 md:pt-16">
        <div className="max-w-3xl">
          <motion.span
            variants={fadeUpVariant(0)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#397BFF]"
          >
            About
          </motion.span>
          <div className="mt-3 overflow-hidden">
            <motion.h2
              variants={maskRevealVariant(0.08)}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              {aboutData.heading}
            </motion.h2>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Personal Introduction & Philosophy */}
          <motion.div
            variants={slideSideVariant("left", 0.12)}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-xl font-medium leading-relaxed text-white sm:text-2xl">
              {aboutData.intro}
            </p>

            {aboutData.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Minimal developer metadata strip */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {profile.location}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Role
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {profile.role}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Availability
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-400">
                  Open to Opportunities
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: My Approach & Technology-focused Highlight Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <motion.div
              variants={slideSideVariant("right", 0.14)}
              className="rounded-2xl border border-white/[0.08] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#397BFF]/45"
            >
              <h3 className="font-display text-lg font-bold text-white">
                {aboutData.approachHeading}
              </h3>
              <ul className="mt-4 space-y-3">
                {aboutData.approachPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <FiCheckCircle
                      size={15}
                      className="mt-0.5 shrink-0 text-[#397BFF]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {aboutData.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <motion.div
                  key={item.label}
                  variants={slideSideVariant("right", 0.22 + idx * 0.08)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.25, ease: easeCinematic }}
                  className="group rounded-2xl border border-white/[0.08] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#397BFF]/45"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#397BFF] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#397BFF]/40">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                        {item.label}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {item.value}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;

import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiNestjs,
  SiJsonwebtokens,
  SiRazorpay,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import { DiGit } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { FiServer, FiMail, FiDatabase, FiMonitor, FiCode } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper";
import { skillCategories } from "../data/portfolioData";
import { fadeUpVariant, maskRevealVariant, staggerContainer, easeCinematic } from "../utils/motion";

const skillIconMap = {
  "React.js": { Icon: FaReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  "Redux Toolkit": { Icon: SiRedux, color: "#764ABC" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  "ES6+": { Icon: SiJavascript, color: "#F7DF1E" },
  HTML5: { Icon: FaHtml5, color: "#E34F26" },
  CSS3: { Icon: FaCss3Alt, color: "#1572B6" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "Responsive Web Design": { Icon: FiMonitor, color: "#397BFF" },
  "DOM Manipulation": { Icon: FiCode, color: "#397BFF" },
  "Node.js": { Icon: FaNodeJs, color: "#339933" },
  "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
  "Nest.js": { Icon: SiNestjs, color: "#E0234E" },
  "RESTful APIs": { Icon: FiServer, color: "#397BFF" },
  "JWT Authentication": { Icon: SiJsonwebtokens, color: "#D63AFF" },
  Mongoose: { Icon: FiDatabase, color: "#880000" },
  Nodemailer: { Icon: FiMail, color: "#22BC66" },
  "Razorpay Payment Integration": { Icon: SiRazorpay, color: "#3395FF" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  Supabase: { Icon: SiSupabase, color: "#3ECF8E" },
  Git: { Icon: DiGit, color: "#F05032" },
  GitHub: { Icon: FaGithub, color: "#FFFFFF" },
  "VS Code": { Icon: VscVscode, color: "#007ACC" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  Vercel: { Icon: SiVercel, color: "#FFFFFF" },
};

const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <div className="border-t border-white/[0.06] pt-8 sm:pt-12 md:pt-16">
      <div className="max-w-3xl">
        <motion.span
          variants={fadeUpVariant(0)}
          className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#397BFF]"
        >
          Technical Skills
        </motion.span>
        <div className="mt-3 overflow-hidden">
          <motion.h2
            variants={maskRevealVariant(0.08)}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Tools &amp; Technologies
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUpVariant(0.16)}
          className="mt-4 text-base text-[#A1A1AA] sm:text-lg"
        >
          The core stack I use to design, build, and ship full-stack web
          applications.
        </motion.p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
        {skillCategories.map((group, groupIdx) => (
          <motion.div
            key={group.category}
            variants={fadeUpVariant(0.08 * groupIdx)}
            className="rounded-3xl border border-white/[0.08] bg-[#111111] p-6 transition-colors duration-300 hover:border-white/20 sm:p-8"
          >
            <div className="border-b border-white/[0.07] pb-4">
              <h3 className="font-display text-xl font-bold text-white">
                {group.category}
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">{group.description}</p>
            </div>

            <motion.div
              variants={staggerContainer(0.04, 0.1)}
              className="mt-6 grid grid-cols-1 gap-3 xs:grid-cols-2"
            >
              {group.skills.map((skill) => {
                const { Icon, color } = skillIconMap[skill.name] || {
                  Icon: FiServer,
                  color: "#397BFF",
                };
                return (
                  <motion.div
                    key={skill.name}
                    variants={fadeUpVariant(0, 0.45)}
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={{ duration: 0.2, ease: easeCinematic }}
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#080808] px-3.5 py-3 transition-colors hover:border-[#397BFF]/50"
                  >
                    <Icon
                      size={18}
                      style={{ color }}
                      className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="text-sm font-medium leading-snug text-white">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        ))}
      </div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;

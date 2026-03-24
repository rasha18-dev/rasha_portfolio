import React from "react";
import { motion } from "framer-motion";
import { textVariant } from "../utils/motion";
import SectionWrapper from "../components/SectionWrapper";

import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGithub, FaLinux } from "react-icons/fa";
import { SiNextdotjs, SiJavascript, SiTailwindcss, SiRedux, SiExpress, SiNestjs, SiMongodb, SiPostgresql, SiFirebase, SiPostman, SiCloudinary } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiGit } from "react-icons/di";

const skills = [
  { name: "React.js", icon: <FaReact size={50} color="#61DAFB" /> },
  { name: "Next.js", icon: <SiNextdotjs size={50} color="#ffffff" /> },
  { name: "HTML5", icon: <FaHtml5 size={50} color="#E34F26" /> },
  { name: "CSS3", icon: <FaCss3Alt size={50} color="#1572B6" /> },
  { name: "JavaScript", icon: <SiJavascript size={50} color="#F7DF1E" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={50} color="#06B6D4" /> },
  { name: "Redux", icon: <SiRedux size={50} color="#764ABC" /> },
  { name: "Node.js", icon: <FaNodeJs size={50} color="#339933" /> },
  { name: "Express.js", icon: <SiExpress size={50} color="#ffffff" /> },
  { name: "NestJS", icon: <SiNestjs size={50} color="#E0234E" /> },
  { name: "MongoDB", icon: <SiMongodb size={50} color="#47A248" /> },
  { name: "PostgreSQL", icon: <SiPostgresql size={50} color="#4169E1" /> },
  { name: "Firebase", icon: <SiFirebase size={50} color="#FFCA28" /> },
  { name: "Git", icon: <DiGit size={50} color="#F05032" /> },
  { name: "GitHub", icon: <FaGithub size={50} color="#ffffff" /> },
  { name: "Postman", icon: <SiPostman size={50} color="#FF6C37" /> },
  { name: "VS Code", icon: <VscVscode size={50} color="#007ACC" /> },
  { name: "Linux", icon: <FaLinux size={50} color="#FCC624" /> },
  { name: "Cloudinary", icon: <SiCloudinary size={50} color="#3448C5" /> },
];

const Skills = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider text-center">What I excel at</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center">Skills.</h2>
      </motion.div>

      <div className="flex flex-row flex-wrap justify-center gap-10 mt-20">
        {skills.map((skill) => (
          <div className="w-28 h-28 flex flex-col justify-center items-center bg-tertiary rounded-full shadow-card glassmorphism hover:scale-110 transition-transform cursor-pointer" key={skill.name}>
            {skill.icon}
            <p className="text-white mt-2 text-xs font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Skills, "skills");

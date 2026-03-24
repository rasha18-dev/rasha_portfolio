import React from "react";
import { motion } from "framer-motion";
import { textVariant } from "../utils/motion";
import SectionWrapper from "../components/SectionWrapper";

const experiences = [
  {
    title: "Full Stack Developer",
    company_name: "Shavztech Solutions",
    iconBg: "#383E56",
    date: "Current",
    points: [
      "Working on MERN stack applications, designing responsive user interfaces.",
      "Implementing REST APIs for backend operations.",
      "Ensuring robust authentication and user management.",
      "Collaborating on various interactive full-stack projects.",
    ],
  },
  {
    title: "Bachelor of Computer Application (BCA)",
    company_name: "Education",
    iconBg: "#E6DEDD",
    date: "Completed",
    points: [
      "Gained comprehensive knowledge in core computer science subjects.",
      "Developed foundational programming and analytical skills.",
      "Worked on various academic projects emphasizing software development and database management.",
    ],
  },
];

const ExperienceCard = ({ experience }) => (
  <div className="bg-[#1d1836] p-8 rounded-2xl sm:w-[500px] w-full mt-5 relative border-l-4 border-[#915eff] shadow-card">
    <div>
      <h3 className="text-white text-[24px] font-bold">{experience.title}</h3>
      <p className="text-secondary text-[16px] font-semibold" style={{ margin: 0 }}>
        {experience.company_name}
      </p>
      <p className="text-white-100 text-[14px] mt-2 italic">{experience.date}</p>
    </div>

    <ul className="mt-5 list-disc ml-5 space-y-2">
      {experience.points.map((point, index) => (
        <li
          key={`experience-point-${index}`}
          className="text-white-100 text-[14px] pl-1 tracking-wider"
        >
          {point}
        </li>
      ))}
    </ul>
  </div>
);

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider text-center">
          What I have done so far
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center">
          Work Experience.
        </h2>
      </motion.div>

      <div className="mt-20 flex flex-col items-center">
        {experiences.map((experience, index) => (
          <ExperienceCard key={index} experience={experience} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");

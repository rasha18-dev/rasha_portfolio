import React from "react";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../components/SectionWrapper";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()} className="text-center mb-10">
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Introduction</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">About Me.</h2>
      </motion.div>

      <div className="flex justify-center w-full">
        <motion.div
           variants={fadeIn("up", "spring", 0.2, 1)}
           className="w-full max-w-4xl bg-tertiary p-10 rounded-2xl glassmorphism shadow-card text-center"
        >
          <p className="text-secondary text-[18px] md:text-[20px] leading-[35px]">
            I am a Full Stack Developer with experience in building real-world web applications using MERN stack. 
            Currently working at Shavztech Solutions as Full Stack Developer. 
            Built projects like ELARA E-commerce, EDVORA LMS, and NestJS E-commerce. 
            Strong in REST API, authentication, MongoDB, PostgreSQL, and responsive UI.
          </p>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");

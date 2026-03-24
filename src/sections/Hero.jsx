import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto flex flex-col justify-center items-center pt-20">
      <div className="max-w-7xl mx-auto sm:px-16 px-6 flex flex-col-reverse md:flex-row items-center gap-10 w-full z-10">
        
        {/* Left Side: Text and Buttons */}
        <motion.div 
          variants={fadeIn("right", "spring", 0.2, 1)}
          initial="hidden"
          animate="show"
          className="flex-1 flex flex-col justify-center text-center md:text-left"
        >
          <h1 className="font-black text-white lg:text-[70px] sm:text-[50px] xs:text-[40px] text-[35px] lg:leading-[85px] mt-2">
            Hi, I'm <span className="text-[#915eff]">Rasha Basim</span>
          </h1>
          <p className="text-[#dfd9ff] font-medium lg:text-[24px] sm:text-[20px] xs:text-[18px] text-[16px] lg:leading-[40px] mt-2 font-bold">
            Full Stack Developer 
          </p>
          <p className="text-secondary font-medium lg:text-[18px] sm:text-[16px] text-[14px] lg:leading-[35px] mt-5 max-w-2xl mx-auto md:mx-0">
            A passionate Full Stack Developer specializing in MERN stack. I build modern, responsive, and secure web applications using React, Node.js, Express, and MongoDB.
          </p>
          
          <div className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#projects">
              <button className="bg-[#915eff] py-3 px-8 rounded-xl text-white font-bold shadow-md shadow-primary hover:bg-purple-600 transition-all">
                View Projects
              </button>
            </a>
            <a href="/resume.pdf" download>
              {/* <button className="bg-tertiary border border-secondary py-3 px-8 rounded-xl text-white font-bold shadow-md glassmorphism hover:bg-white/10 transition-all">
                Download Resume
              </button> */}
            </a>
            <a href="#contact">
              <button className="bg-tertiary border border-secondary py-3 px-8 rounded-xl text-white font-bold shadow-md glassmorphism hover:bg-white/10 transition-all">
                Contact
              </button>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Profile Image */}
        <motion.div 
          variants={fadeIn("left", "spring", 0.4, 1)}
          initial="hidden"
          animate="show"
          className="flex-1 flex justify-center md:justify-end items-center"
        >
          <div className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[350px] lg:h-[350px] rounded-full p-2 violet-gradient drop-shadow-2xl">
            <img 
              src="rashalinklin.jpeg" 
              alt="Rasha Basim V" 
              className="w-full h-full object-cover rounded-full border-4 border-tertiary"
              onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Rasha+Basim&background=1d1836&color=fff&size=512"; }}
            />
          </div>
        </motion.div>

      </div>

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 hover:border-[#915eff] transition-colors">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;

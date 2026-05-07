import React from "react";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../components/SectionWrapper";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    name: "ELARA E-commerce",
    description:
      "A comprehensive E-Commerce platform featuring JWT authentication, an admin dashboard, product CRUD operations, cart & wishlist functionalities, and stock management. Including an OTP password reset feature.",
    tags: [
      { name: "mongodb", color: "text-green-500" },
      { name: "express", color: "text-gray-400" },
      { name: "react", color: "text-blue-400" },
      { name: "node.js", color: "text-green-500" },
    ],
    image: "/projects/elara.png",
    source_code_link: "https://github.com/rasha18-dev",
    live_link: "https://rumea.vercel.app",
  },
  {
    name: "EDVORA LMS",
    description:
      "A collaborative Learning Management System project. Features include a one-student-one-mentor system, demo class bookings, and 1:1 session scheduling.",
    tags: [
      { name: "mern", color: "text-blue-500" },
      { name: "fullstack", color: "text-pink-500" },
      { name: "team-project", color: "text-yellow-500" },
    ],
    image: "/projects/edvora.jpeg",
    source_code_link: "https://github.com/rasha18-dev",
    live_link: "#",
  },
  {
    name: "NestJS E-commerce",
    description:
      "An advanced e-commerce backend powered by NestJS and PostgreSQL, complemented by a React frontend. Incorporates robust authentication and a custom cart system.",
    tags: [
      { name: "nestjs", color: "text-red-500" },
      { name: "postgresql", color: "text-blue-600" },
      { name: "react", color: "text-blue-400" },
    ],
    image: "/projects/nestjs-shop.png",
    source_code_link: "https://github.com/rasha18-dev",
  },
  {
    name: "Autoglide",
    description:
      "A premium, cinematic automotive landing page featuring high-end GSAP-driven scroll animations, interactive lighting effects, and a sophisticated 'Boutique' studio aesthetic.",
    tags: [
      { name: "react", color: "text-blue-500" },
      { name: "gsap", color: "text-green-500" },
      { name: "animations", color: "text-pink-500" },
    ],
    image: "/projects/autoglide.png",
    source_code_link: "https://github.com/rasha18-dev",
    live_link: "https://autoglide.vercel.app/blog",
  },
];

const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_link }) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <div className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full glassmorphism shadow-card h-full flex flex-col justify-between">
        <div>
          <div className="relative w-full h-[230px] rounded-2xl overflow-hidden group">
            <img 
              src={image} 
              alt={name} 
              className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500" 
              onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.classList.add('bg-gray-800', 'flex', 'items-center', 'justify-center'); e.target.parentElement.innerHTML += `<span class="text-secondary font-bold text-xl">${name}</span>`; }}
            />
            <div className="absolute inset-0 flex justify-end m-3 card-img_hover gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:bg-white/20 transition-all shadow-md shadow-primary"
                title="Source Code"
              >
                <FaGithub size={24} className="text-white" />
              </div>
              {live_link && (
                <div
                  onClick={() => window.open(live_link, "_blank")}
                  className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:bg-white/20 transition-all shadow-md shadow-primary"
                  title="Live Preview"
                >
                  <FaExternalLinkAlt size={20} className="text-white" />
                </div>
              )}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-white font-bold text-[24px]">{name}</h3>
            <p className="mt-2 text-secondary text-[14px]">{description}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          My work
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          Projects.
        </h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Following projects showcases my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories. It reflects my ability to solve complex problems, work with different technologies, and manage projects effectively.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Projects, "projects");

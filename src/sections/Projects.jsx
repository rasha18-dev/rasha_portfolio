import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiX,
  FiGlobe,
  FiUser,
} from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper";
import { projects } from "../data/portfolioData";
import { fadeUpVariant, maskRevealVariant, easeCinematic } from "../utils/motion";

const filterTabs = [
  "All",
  "Client & Business",
  "E-Commerce",
  "Design & Brand",
  "Full-Stack",
];

const BrowserMockupPreview = ({ name, domain, category }) => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#15171c] via-[#101114] to-[#080808] p-5 sm:p-6">
    <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-70" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#397BFF]/15 blur-3xl transition-opacity duration-500 group-hover:bg-[#397BFF]/25"
    />

    {/* Minimal Browser Chrome Bar */}
    <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#080808]/90 px-3.5 py-2 backdrop-blur-md">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-[#397BFF]/80" />
      </div>
      <div className="flex items-center gap-1.5 truncate px-3 font-mono text-[11px] text-[#A1A1AA]">
        <FiGlobe size={11} className="shrink-0 text-[#397BFF]" />
        <span className="truncate">{domain || "web-application"}</span>
      </div>
      <span className="text-[10px] font-medium uppercase tracking-wider text-white/40">
        Live
      </span>
    </div>

    {/* Centerpiece Typography Preview */}
    <div className="relative z-10 my-auto pt-4">
      <span className="inline-block rounded-full border border-white/10 bg-[#080808]/80 px-3 py-1 text-[11px] font-medium text-[#A1A1AA]">
        {category}
      </span>
      <p className="mt-3 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-white sm:text-[26px]">
        {name}
      </p>
    </div>

    <div className="relative z-10 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-[#A1A1AA]">
      <span>Responsive Web Application</span>
      <span className="inline-flex items-center gap-1 font-medium text-[#397BFF]">
        Preview <FiArrowUpRight size={13} />
      </span>
    </div>
  </div>
);

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.28, ease: easeCinematic }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#111111] p-6 shadow-card sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#080808] text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-white"
        >
          <FiX size={18} />
        </button>

        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397BFF]">
          {project.category}
        </span>
        <h3
          id="project-modal-title"
          className="mt-2 pr-10 font-display text-2xl font-bold text-white sm:text-3xl"
        >
          {project.name}
        </h3>

        <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080808]">
          {project.image ? (
            <img
              src={project.image}
              alt={project.name}
              className="h-full w-full object-contain"
            />
          ) : (
            <BrowserMockupPreview
              name={project.name}
              domain={project.domain}
              category={project.category}
            />
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[#A1A1AA]">
          <div className="flex items-center gap-2">
            <FiUser className="text-[#397BFF]" size={15} />
            <span>
              <strong className="font-medium text-white">Role:</strong>{" "}
              {project.role}
            </span>
          </div>
          {project.domain && (
            <span className="font-mono text-xs text-[#A1A1AA]">
              {project.domain}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {project.details}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white/70">
            Technology Stack
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.08] bg-[#080808] px-3 py-1.5 text-xs font-medium text-[#A1A1AA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#397BFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2968eb]"
              >
                <span>Visit Live Site</span>
                <FiArrowUpRight size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080808] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30"
              >
                <FiGithub size={16} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const ProjectCard = ({ project, index, onSelect }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(57, 123, 255, 0.12), transparent 75%)`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.04, 0.2),
        ease: easeCinematic,
      }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111111] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#397BFF]/45 hover:shadow-glow"
    >
      {/* Interactive cursor-tracking spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Visual Media / Browser Preview */}
      <a
        href={project.liveUrl || undefined}
        target={project.liveUrl ? "_blank" : undefined}
        rel={project.liveUrl ? "noreferrer" : undefined}
        onClick={(e) => {
          if (!project.liveUrl) {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#080808]"
      >
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            {project.domain && (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080808]/85 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                <FiGlobe size={11} className="text-[#397BFF]" />
                {project.domain}
              </span>
            )}
          </>
        ) : (
          <BrowserMockupPreview
            name={project.name}
            domain={project.domain}
            category={project.category}
          />
        )}
      </a>

      {/* Card Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#397BFF]">
              {project.category}
            </span>
            <span className="text-xs text-[#A1A1AA]">
              Role:{" "}
              <strong className="font-medium text-white">{project.role}</strong>
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
            {project.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.07] bg-[#080808] px-2.5 py-1 text-xs font-medium text-[#A1A1AA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#397BFF]"
          >
            <span>View Details</span>
            <FiArrowUpRight size={16} />
          </button>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#080808] px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
              >
                <FiGithub size={14} />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#397BFF]/15 px-3.5 py-1.5 text-xs font-semibold text-[#397BFF] transition-colors hover:bg-[#397BFF] hover:text-white"
              >
                <span>Live Site</span>
                <FiArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <SectionWrapper id="projects">
      <div className="border-t border-white/[0.06] pt-8 sm:pt-12 md:pt-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.span
              variants={fadeUpVariant(0)}
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#397BFF]"
            >
              Featured Projects
            </motion.span>
            <div className="mt-3 overflow-hidden">
              <motion.h2
                variants={maskRevealVariant(0.08)}
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
              >
                Selected Work
              </motion.h2>
            </div>
            <motion.p
              variants={fadeUpVariant(0.16)}
              className="mt-4 text-base text-[#A1A1AA] sm:text-lg"
            >
              Live client websites, e-commerce platforms, and full-stack web
              applications engineered for performance and clarity.
            </motion.p>
          </div>

          {/* Filter Pills */}
          <motion.div
            variants={fadeUpVariant(0.1)}
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "border border-white/10 bg-[#111111] text-[#A1A1AA] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#397BFF]"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-7 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
};

export default Projects;

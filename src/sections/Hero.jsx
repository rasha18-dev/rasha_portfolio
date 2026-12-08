import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { FiArrowRight, FiArrowDown } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import { easeCinematic } from "../utils/motion";

const heroWords = ["Building", "Digital", "Experiences", "That", "Matter."];
const rotatingRoles = [
  "Full-Stack Developer",
  "React & Next.js Engineer",
  "Node.js & API Architect",
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  // Smooth cursor-tracking ambient spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const cursorSpotlight = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(57, 123, 255, 0.12), transparent 70%)`;

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080808] pt-24 pb-16"
    >
      {/* Subtle architectural grid & interactive cursor glow */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        aria-hidden="true"
        style={{ background: cursorSpotlight }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Continuous drifting ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -25, 15, 0],
          opacity: [0.3, 0.55, 0.3],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-36 right-[-8%] h-[520px] w-[520px] rounded-full bg-[#397BFF]/15 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 20, -20, 0],
          opacity: [0.18, 0.35, 0.18],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[380px] w-[380px] rounded-full bg-[#397BFF]/[0.08] blur-[120px]"
      />

      {/* Subtle floating background particles */}
      {[
        { top: "22%", left: "12%", delay: 0, dur: 6 },
        { top: "68%", left: "8%", delay: 1.4, dur: 7.5 },
        { top: "28%", left: "48%", delay: 0.8, dur: 8 },
        { top: "76%", left: "44%", delay: 2.1, dur: 6.8 },
      ].map((dot, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          style={{ top: dot.top, left: dot.left }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.15, 0.65, 0.15],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: dot.dur,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute hidden h-1.5 w-1.5 rounded-full bg-[#397BFF]/70 md:block"
        />
      ))}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-7">
          {/* Availability Indicator + Live Cycling Role */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeCinematic }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111111]/90 px-4 py-2 text-xs font-medium tracking-wide text-[#A1A1AA]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
            </div>

            <div className="inline-flex h-8 items-center overflow-hidden rounded-full border border-[#397BFF]/25 bg-[#397BFF]/10 px-3.5 text-xs font-semibold text-[#397BFF]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingRoles[roleIndex]}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.35, ease: easeCinematic }}
                  className="inline-block whitespace-nowrap"
                >
                  {rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Animated Heading Reveal */}
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[64px]">
            {heroWords.map((word, idx) => (
              <span
                key={word}
                className="mr-[0.26em] inline-block overflow-hidden pb-1"
              >
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1 + idx * 0.07,
                    ease: easeCinematic,
                  }}
                  className={`inline-block ${
                    word === "Matter." ? "text-[#397BFF]" : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: easeCinematic }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {profile.heroSubheading}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.58, ease: easeCinematic }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#397BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-[#2968eb]"
            >
              {/* Subtle live light sweep */}
              <motion.span
                aria-hidden="true"
                animate={{ x: ["-120%", "220%"] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span className="relative z-10">View My Work</span>
              <FiArrowRight className="relative z-10 transition-transform group-hover:translate-x-0.5" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-[#161618]"
            >
              <span>Let&apos;s Connect</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right: Circular Halo-Lit Portrait with Live Orbital Motion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: easeCinematic }}
          className="relative -mt-4 flex items-center justify-center lg:col-span-5 lg:-mt-10 lg:justify-end"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] lg:h-[380px] lg:w-[380px]"
          >
            {/* Electric-blue breathing halo glow */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.1, 1], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#397BFF]/30 blur-2xl"
            />

            {/* Outer counter-rotating orbital ring with glowing dot */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[#397BFF]/25"
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#397BFF] shadow-[0_0_10px_#397BFF]" />
            </motion.div>

            {/* Inner slow reverse orbital arc */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-1 rounded-full border border-white/[0.06]"
            >
              <span className="absolute bottom-2 right-6 h-1.5 w-1.5 rounded-full bg-white/50" />
            </motion.div>

            {/* Subtle dot-matrix accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 top-1/2 hidden h-24 w-16 -translate-y-1/2 opacity-30 sm:block"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            />

            {/* Circular portrait with soft blended edge */}
            <div
              className="relative h-full w-full overflow-hidden rounded-full bg-[#080808]"
              style={{
                maskImage:
                  "radial-gradient(circle, black 58%, transparent 98%)",
                WebkitMaskImage:
                  "radial-gradient(circle, black 58%, transparent 98%)",
              }}
            >
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-full w-full scale-[1.2] object-cover object-[50%_22%] brightness-95 contrast-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, transparent 52%, rgba(8, 8, 8, 0.55) 80%, #080808 100%)",
                }}
              />
            </div>

            {/* 1+ Years Experience Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.7 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute -bottom-2 right-0 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#111111]/90 px-4 py-2.5 shadow-card backdrop-blur-md sm:right-2"
            >
              <span className="font-display text-xl font-extrabold text-[#397BFF]">
                1+
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-white">Years</p>
                <p className="text-[11px] text-[#A1A1AA]">Experience</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A1A1AA] transition-colors hover:text-white sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiArrowDown />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Hero;

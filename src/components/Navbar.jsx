import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { navLinks, profile } from "../data/portfolioData";

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveId(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#080808]/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#397BFF] via-[#6ca0ff] to-[#397BFF]"
      />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16"
      >
        {/* Left: Brand / Name */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111111] font-display text-sm font-bold tracking-tight text-white transition-colors group-hover:border-[#397BFF]/60">
            {profile.brandMark}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white">
            {profile.name}
          </span>
        </a>

        {/* Center/Right: Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#A1A1AA] hover:text-white"
                  }`}
                >
                  {link.title}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-[#397BFF]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={() => handleNavClick("contact")}
            className="hidden items-center gap-1.5 rounded-full bg-[#397BFF] px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-[#2968eb] active:scale-[0.98] sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <FiArrowUpRight className="text-base" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111111] text-white transition-colors hover:border-white/25 lg:hidden"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/10 bg-[#080808]/95 px-6 pb-8 pt-4 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#111111] text-white"
                          : "text-[#A1A1AA] hover:bg-[#111111]/60 hover:text-white"
                      }`}
                    >
                      <span>{link.title}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#397BFF]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact"
              onClick={() => handleNavClick("contact")}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#397BFF] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2968eb]"
            >
              <span>Let&apos;s Talk</span>
              <FiArrowUpRight className="text-base" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

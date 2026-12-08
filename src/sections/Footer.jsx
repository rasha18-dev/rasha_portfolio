import { motion } from "framer-motion";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { navLinks, profile } from "../data/portfolioData";
import { easeCinematic } from "../utils/motion";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: easeCinematic }}
      className="border-t border-white/[0.08] bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111111] font-display text-sm font-bold text-white">
              {profile.brandMark}
            </span>
            <div>
              <p className="font-display text-base font-semibold text-white">
                {profile.name}
              </p>
              <p className="text-xs text-[#A1A1AA]">{profile.role}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-sm text-[#A1A1AA] transition-colors hover:text-white"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <FiGithub size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <FiLinkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <FiMail size={16} />
            </a>
            <a
              href={`https://wa.me/${profile.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <FaWhatsapp size={16} />
            </a>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#397BFF]/50 hover:text-[#397BFF]"
            >
              <span>Top</span>
              <FiArrowUp size={14} />
            </motion.button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </p>
          <p>Built with React, Vite, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

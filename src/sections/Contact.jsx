import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiLinkedin,
  FiGithub,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SectionWrapper from "../components/SectionWrapper";
import { profile } from "../data/portfolioData";
import {
  fadeUpVariant,
  maskRevealVariant,
  slideSideVariant,
  scaleBlurVariant,
} from "../utils/motion";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) return;

    const whatsappText = [
      `Hi ${profile.name},`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Message: ${message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
      whatsappText
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  const contactChannels = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: FiMail,
      external: false,
    },
    {
      label: "WhatsApp",
      value: profile.phone,
      href: `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
        "Hi Rasha, I'd like to discuss a project."
      )}`,
      icon: FaWhatsapp,
      external: true,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: profile.linkedin,
      icon: FiLinkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: "@rasha18-dev",
      href: profile.github,
      icon: FiGithub,
      external: true,
    },
  ];

  return (
    <SectionWrapper id="contact">
      <div className="border-t border-white/[0.06] pt-8 sm:pt-12 md:pt-16">
      <div className="max-w-3xl">
        <motion.span
          variants={fadeUpVariant(0)}
          className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#397BFF]"
        >
          Contact
        </motion.span>
        <div className="mt-3 overflow-hidden">
          <motion.h2
            variants={maskRevealVariant(0.08)}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Have a Project in Mind?
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUpVariant(0.16)}
          className="mt-4 text-base text-[#A1A1AA] sm:text-lg"
        >
          Whether you&apos;re looking to build a new web application, collaborate
          on a product, or discuss an opportunity, feel free to reach out.
        </motion.p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Channels */}
        <motion.div
          variants={slideSideVariant("left", 0.12)}
          className="flex flex-col justify-between gap-4 lg:col-span-5"
        >
          <div className="space-y-3">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noreferrer" : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111111] p-5 transition-all duration-300 hover:border-[#397BFF]/45"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#397BFF] transition-colors group-hover:border-[#397BFF]/40">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                        {channel.value}
                      </p>
                    </div>
                  </div>
                  <FiArrowUpRight
                    size={18}
                    className="text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </a>
              );
            })}
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-[#111111]/60 p-5 text-sm text-[#A1A1AA]">
            Based in <span className="font-medium text-white">{profile.location}</span>.
            Available for remote collaborations worldwide.
          </div>
        </motion.div>

        {/* Right: Interactive Contact Form */}
        <motion.div
          variants={scaleBlurVariant(0.18)}
          className="rounded-3xl border border-white/[0.08] bg-[#111111] p-6 sm:p-8 lg:col-span-7"
        >
          {status === "sent" ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#397BFF]/15 text-[#397BFF]">
                <FiCheck size={26} />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Opening WhatsApp
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                Your message has been prepared for WhatsApp ({profile.phone}).
                If it didn&apos;t open automatically, you can also reach me via{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[#397BFF] underline-offset-4 hover:underline"
                >
                  email
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full border border-white/15 bg-[#080808] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/30"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-[#A1A1AA]/50 focus:border-[#397BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-[#A1A1AA]/50 focus:border-[#397BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or goals..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-[#A1A1AA]/50 focus:border-[#397BFF] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#397BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-[#2968eb]"
                >
                  <FaWhatsapp size={17} />
                  <span>Send via WhatsApp</span>
                </button>

                <span className="text-xs text-[#A1A1AA]">
                  Or email directly at{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-white underline-offset-4 hover:text-[#397BFF] hover:underline"
                  >
                    {profile.email}
                  </a>
                </span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;

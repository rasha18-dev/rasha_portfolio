import { motion } from "framer-motion";
import { staggerContainer } from "../utils/motion";

const SectionWrapper = ({ id, className = "", children }) => {
  return (
    <motion.section
      id={id}
      variants={staggerContainer(0.08, 0.04)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 md:py-28 lg:px-16 ${className}`}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;

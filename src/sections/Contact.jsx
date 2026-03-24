import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { slideIn } from "../utils/motion";
import SectionWrapper from "../components/SectionWrapper";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert("Thank you. I will get back to you as soon as possible.");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl glassmorphism"
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Get in touch</p>
        <h3 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>

          <button
            type="submit"
            className="bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px] flex justify-center items-center"
      >
        <div className="text-center bg-tertiary p-10 rounded-2xl glassmorphism glassmorphism-hover transition-all w-full max-w-sm">
           <h4 className="text-white text-2xl font-bold mb-4">Connect With Me</h4>
           <div className="flex flex-col gap-5 text-secondary">
             <p className="hover:text-white transition-colors">
               <span className="font-bold">Email: </span>
               <a href="mailto:rasha18.dev@gmail.com">rasha18.dev@gmail.com</a>
             </p>
             <p className="hover:text-white transition-colors">
               <span className="font-bold">Phone: </span>
               <a href="tel:+917736952028">+91 77369 52028</a>
             </p>
             <p className="hover:text-white transition-colors">
               <span className="font-bold">Location: </span>
               Palakkad, Kerala, India
             </p>
             <p className="hover:text-white transition-colors">
               <span className="font-bold">LinkedIn: </span>
               <a href="https://www.linkedin.com/in/rasha-basim-b8773b3a9" target="_blank" rel="noreferrer">rasha-basim-b8773b3a9</a>
             </p>
             <p className="hover:text-white transition-colors">
               <span className="font-bold">GitHub: </span>
               <a href="https://github.com/rasha18-dev" target="_blank" rel="noreferrer">rasha18-dev</a>
             </p>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

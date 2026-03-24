import React from "react";

const Footer = () => {
  return (
    <footer className="w-full text-center py-6 bg-tertiary glassmorphism mt-10">
      <p className="text-secondary text-sm">
        &copy; {new Date().getFullYear()} Rasha Basim V. All rights reserved.
      </p>
      <div className="flex justify-center gap-4 mt-2">
        <a href="https://github.com/rasha18-dev" target="_blank" rel="noreferrer" className="text-secondary hover:text-white transition-colors">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/rasha-basim-b8773b3a9" target="_blank" rel="noreferrer" className="text-secondary hover:text-white transition-colors">
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;

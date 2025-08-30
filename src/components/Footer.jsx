import React from "react";
import { Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-black pt-24 pb-12 overflow-hidden text-center">
      {/* Decorative Wave Layer */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180 opacity-30">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39 56.29C379.9 52.62 438.5 48.95 497.12 47.72c58.62-1.23 117.23.08 175.85 1.4s117.23 2.64 175.85 1.74c58.62-.9 117.23-3.72 175.85-6.54V120H0V95.15c107.13-17.2 214.26-35.1 321.39-38.86z"
            fill="#4f46e5"
            fillOpacity="0.3"
          ></path>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Brand */}
        <h3 className="text-2xl font-extrabold mb-3 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Cyberli
        </h3>
        <p className="text-gray-300 mb-6 text-sm md:text-base max-w-lg mx-auto">
          Empowering truth with{" "}
          <span className="font-semibold text-indigo-400">
            AI-driven fact-checking
          </span>.
        </p>

        {/* Links */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-8 text-sm font-medium">
          {["Features", "Use Cases", "Testimonials"].map((link, i) => (
            <a
              key={i}
              href={`#${link.toLowerCase().replace(" ", "")}`}
              className="relative group text-gray-300 hover:text-white transition"
            >
              {link}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 md:gap-6 mb-8">
          {[
            { icon: <Github className="w-5 h-5" />, url: "#" },
            { icon: <Twitter className="w-5 h-5" />, url: "#" },
            { icon: <Linkedin className="w-5 h-5" />, url: "#" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.url}
              className="p-3 rounded-full bg-white/10 border border-white/20 text-gray-300 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white transition transform hover:-translate-y-1"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="text-gray-500 text-xs md:text-sm">
          © {new Date().getFullYear()} Cyberli. Built for Hackathons 🚀
        </p>
      </div>
    </footer>
  );
};

export default Footer;

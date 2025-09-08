import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-16 sm:py-20 text-center text-white overflow-hidden bg-black dark:bg-gray-900">
      {/* Multi-layered animated blobs */}
      <div
        className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full filter blur-3xl opacity-30 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 animate-blobGradient mix-blend-multiply"
        style={{ top: `${-100 + scrollY * 0.05}px`, left: `${-100 + scrollY * 0.03}px` }}
      ></div>

      <div
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full filter blur-3xl opacity-25 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 animate-blobGradient mix-blend-multiply"
        style={{ top: `${50 + scrollY * 0.03}px`, right: `${-120 + scrollY * 0.02}px` }}
      ></div>

      <div
        className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full filter blur-3xl opacity-30 bg-gradient-to-r from-red-400 via-orange-400 to-pink-400 animate-blobGradient mix-blend-multiply"
        style={{ bottom: `${-80 + scrollY * 0.04}px`, left: `${20 + scrollY * 0.01}px` }}
      ></div>

      {/* Footer content */}
      <div className="relative z-10">
        <p className="mb-8 font-medium text-base sm:text-lg">
          © {new Date().getFullYear()} Sagnik Mallick. Built with React + Tailwind.
        </p>

        {/* Social icons */}
        <div className="flex justify-center space-x-6 sm:space-x-12">
          {[
            { href: "https://github.com/sagnikmallick", icon: <FaGithub size={28} /> },
            { href: "https://www.linkedin.com/in/sagnikmallick", icon: <FaLinkedin size={28} /> },
            { href: "mailto:sagnikmallick9749@gmail.com", icon: <FaEnvelope size={28} /> },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-white transform transition-transform duration-500 hover:scale-125 hover:-translate-y-2 hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.8)]"
            >
              {item.icon}
              <span className="absolute inset-0 rounded-full bg-white opacity-20 blur-xl animate-pulse"></span>
            </a>
          ))}
        </div>
      </div>

      {/* Back-to-top button */}
      <button
        onClick={scrollToTop}
        className="absolute sm:right-6 sm:bottom-6 right-4 bottom-4 p-4 rounded-full bg-white text-red-500 shadow-lg animate-pulse hover:scale-110 transition-transform"
        aria-label="Back to Top"
      >
        <FaArrowUp size={22} />
      </button>
    </footer>
  );
}

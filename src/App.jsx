"use client";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="text-neutral-900 dark:text-neutral-100 font-display relative">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 md:px-6 space-y-20 md:space-y-28">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      {/* Floating back-to-top button */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-md shadow-lg hover:scale-110 transition-transform duration-300"
        >
          ↑
        </button>
      )}

      {/* Animated Footer */}
      <Footer />
    </div>
  );
}

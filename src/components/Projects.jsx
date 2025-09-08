"use client";
import { useState, useEffect } from "react";
import { motion as M, AnimatePresence } from "framer-motion";

const items = [
  {
    title: "E-commerce Website (MERN)",
    year: "2023",
    desc: "Full-stack e-commerce with auth, product catalog, payments; reduced load time by ~20% with performance optimizations.",
    img: "https://source.unsplash.com/1200x800/?ecommerce,website",
    links: [
      { label: "Code", href: "https://github.com/your-github-username/ecommerce-mern" },
      { label: "Live", href: "https://your-live-demo-link.com" },
    ],
  },
  {
    title: "Library Management System",
    year: "2024",
    desc: "Manages books, members, issuing/returns, and reporting. Designed for day-to-day library operations.",
    img: "https://source.unsplash.com/1200x800/?library,books",
    links: [{ label: "Code", href: "https://github.com/your-github-username/library-management" }],
  },
];

export default function Projects() {
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") setSelectedImg(null); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section id="projects" className="section">
      <M.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-6 gradient-text text-center"
      >
        Projects
      </M.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {items.map((p, idx) => (
          <M.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="card bg-white/30 dark:bg-neutral-950/30 backdrop-blur-xl border border-white/10 p-5 transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Project Thumbnail */}
            {p.img && (
              <div
                className="overflow-hidden rounded-xl mb-3 cursor-pointer border border-white/10"
                onClick={() => setSelectedImg(p.img)}
              >
                <M.img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-40 sm:h-48 object-cover rounded-xl"
                  initial={{ boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
                  whileHover={{ scale: 1.05, boxShadow: "0px 0px 12px rgba(59,130,246,0.6)" }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            )}

            {/* Title + Year */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold gradient-text">{p.title}</h3>
                <div className="text-sm text-neutral-500">{p.year}</div>
              </div>
            </div>

            {/* Description */}
            <p className="mt-2 sm:mt-3 text-neutral-700 dark:text-neutral-300">{p.desc}</p>

            {/* Links */}
            <div className="mt-3 flex flex-wrap gap-3">
              {p.links?.map((l, i) => (
                <M.a
                  key={i}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0px 0px 10px rgba(59,130,246,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  className="px-3 py-1 rounded-xl border border-white/10 bg-white/70 dark:bg-white/[0.06] text-sm sm:text-base transition"
                >
                  {l.label}
                </M.a>
              ))}
            </div>
          </M.div>
        ))}
      </div>

      {/* Modal Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <M.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
          >
            <M.img
              src={selectedImg}
              alt="Preview"
              className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
          </M.div>
        )}
      </AnimatePresence>
    </section>
  );
}

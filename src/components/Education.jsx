"use client";
import { motion } from "framer-motion";

const { h2: MotionH2, div: MotionDiv } = motion;

const schools = [
  {
    name: "The Neotia University",
    degree: "B.Tech in Computer Science (Major: Cybersecurity)",
    period: "Jul 2021 – Jun 2025",
    details: "CGPA: 8.12/10",
  },
  {
    name: "Burdwan Banipith High School (H.S.)",
    degree: "Higher Secondary (WBCHSE)",
    period: "May 2019 – Mar 2021",
    details: "69.78%",
  },
  {
    name: "Burdwan C.M.S. High School (H.S.)",
    degree: "Secondary (WBSE)",
    period: "",
    details: "68.89%",
  },
];

export default function Education() {
  return (
    <section id="education" className="section">
      {/* Animated Heading */}
      <MotionH2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl sm:text-3xl font-bold mb-6 text-center sm:text-left gradient-text"
      >
        Education
      </MotionH2>

      <div className="grid gap-4 sm:gap-6">
        {schools.map((s, idx) => (
          <MotionDiv
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.25, duration: 0.7, ease: "easeOut" }}
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 8px 25px rgba(59,130,246,0.25)",
            }}
            className="card transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
              <div className="w-full sm:w-auto">
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.25 + 0.2, duration: 0.4 }}
                  className="text-neutral-500"
                >
                  {s.degree}
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.25 + 0.3, duration: 0.4 }}
                className="text-sm text-neutral-500 mt-1 sm:mt-0"
              >
                {s.period}
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.25 + 0.4, duration: 0.4 }}
              className="mt-2 text-sm text-neutral-700 dark:text-neutral-300"
            >
              {s.details}
            </motion.div>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
}

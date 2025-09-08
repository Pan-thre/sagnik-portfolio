"use client";
import { motion } from "framer-motion";

const { h2: MotionH2, div: MotionDiv, ul: MotionUl, li: MotionLi } = motion;

const roles = [
  {
    company: "DataSpace Academy (Satts Cyber Tech Pvt. Ltd.)",
    period: "Jan 2025 – Jun 2025",
    title: "Web Development Intern",
    points: [
      "Worked on a Ticketing System using MERN (MongoDB, Express.js, React, Node.js).",
      "Contributed to live projects; strengthened full-stack skills and teamwork.",
    ],
  },
  {
    company: "WEBEL (West Bengal Electronics Industry Development Corp.)",
    period: "Jun 2024 – Aug 2024",
    title: "Cybersecurity Intern",
    points: [
      "Built a secure email server; implemented disk encryption and security best practices.",
    ],
  },
  {
    company: "AILABS",
    period: "Jun 2023 – Aug 2023",
    title: "Cyber Security Trainee",
    points: [
      "Completed Industrial Internship cum Training Program on Cyber Security.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      {/* Animated Heading */}
      <MotionH2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl sm:text-3xl font-bold mb-6 text-center sm:text-left gradient-text"
      >
        Experience
      </MotionH2>

      <div className="grid gap-4 sm:gap-6">
        {roles.map((r, idx) => (
          <MotionDiv
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.25, duration: 0.7, ease: "easeOut" }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0px 8px 25px rgba(59,130,246,0.25)",
            }}
            className="card transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
              <div className="w-full sm:w-auto">
                <h3 className="text-xl font-semibold">{r.title}</h3>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.25 + 0.2, duration: 0.4 }}
                  className="text-neutral-500"
                >
                  {r.company}
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.25 + 0.3, duration: 0.4 }}
                className="text-sm text-neutral-500 mt-1 sm:mt-0"
              >
                {r.period}
              </motion.div>
            </div>

            {/* Points list */}
            <MotionUl className="mt-3 list-disc pl-5 text-sm space-y-2 sm:space-y-1 text-neutral-700 dark:text-neutral-300">
              {r.points.map((p, i) => (
                <MotionLi
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: idx * 0.25 + i * 0.15 + 0.4,
                    duration: 0.4,
                  }}
                >
                  {p}
                </MotionLi>
              ))}
            </MotionUl>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
}

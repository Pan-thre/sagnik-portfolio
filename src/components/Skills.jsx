"use client";
import { motion } from "framer-motion";

const { h2: MotionH2, div: MotionDiv, span: MotionSpan } = motion;

const skillGroups = [
  { title: "Frontend", items: ["React.js", "HTML", "CSS", "JavaScript", "Tailwind CSS", "Angular"] },
  { title: "Backend", items: ["Node.js", "Express.js"] },
  { title: "Databases", items: ["MongoDB"] },
  { title: "Other", items: ["WordPress", "Git", "REST APIs"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <MotionH2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-6 gradient-text text-center"
      >
        Skills
      </MotionH2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {skillGroups.map((group, groupIdx) => (
          <MotionDiv
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIdx * 0.2, duration: 0.6 }}
            className="card p-4 sm:p-5"
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-3 gradient-text">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, idx) => (
                <MotionSpan
                  key={item}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0px 0px 12px rgba(59,130,246,0.6)",
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    delay: groupIdx * 0.2 + idx * 0.05,
                  }}
                  className="px-3 py-1 rounded-full border border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs sm:text-sm cursor-pointer"
                >
                  {item}
                </MotionSpan>
              ))}
            </div>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
}

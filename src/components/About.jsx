import { motion as M } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Profile Section */}
        <div className="flex flex-col items-center gap-5">
          <M.img
            src="/photo.jpg"
            alt="Sagnik Mallick"
            className="w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-full border-4 border-white/20 shadow-lg"
            initial={{ boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
            whileHover={{
              scale: 1.1,
              boxShadow: "0px 0px 25px rgba(59,130,246,0.6)",
            }}
            transition={{ type: "spring", stiffness: 200 }}
          />

          <M.a
            href="/Resume.pdf"
            download
            className="btn w-full sm:w-auto text-center"
            initial={{ boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
            whileHover={{
              scale: 1.1,
              backgroundColor: "#2563eb",
              boxShadow: "0px 0px 20px rgba(59,130,246,0.6)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            📄 Download Resume
          </M.a>

          <div className="flex gap-5 mt-2 justify-center">
            <M.a
              href="https://linkedin.com/in/your-linkedin"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="text-blue-600 dark:text-blue-400 text-2xl"
            >
              <FaLinkedin />
            </M.a>
            <M.a
              href="https://github.com/Pan-thre"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-800 dark:text-gray-200 text-2xl"
            >
              <FaGithub />
            </M.a>
            <M.a
              href="mailto:sagnikmallick9749@gmail.com"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="text-red-600 dark:text-red-400 text-2xl"
            >
              <FaEnvelope />
            </M.a>
          </div>
        </div>

        {/* About Info */}
        <M.div
          className="card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 gradient-text">About Me</h2>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm sm:text-base">
            A self-motivated and quick learner with a strong analytical mindset and a passion for technology.
            Adept at problem-solving and delivering innovative solutions through technical expertise.
          </p>

          <ul className="mt-4 text-sm sm:text-base list-disc pl-5 text-neutral-600 dark:text-neutral-300 space-y-1">
            <li>Based in West Bengal, India</li>
            <li>Languages: English, Bengali, Hindi</li>
            <li>Open to Web Dev internships and full-time roles</li>
          </ul>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              { label: "Current CGPA", value: "8.12/10" },
              { label: "Major", value: "Cybersecurity" },
              { label: "Focus", value: "MERN Stack" },
              { label: "Availability", value: "Immediate" },
            ].map((fact, i) => (
              <M.div
                key={i}
                className="p-3 rounded-xl bg-white/70 dark:bg-white/[0.06] border border-white/10 text-center"
                initial={{ boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 0px 15px rgba(255,255,255,0.3)",
                }}
                transition={{ type: "spring", stiffness: 250 }}
              >
                <div className="text-neutral-500">{fact.label}</div>
                <div className="text-lg font-bold">{fact.value}</div>
              </M.div>
            ))}
          </div>
        </M.div>
      </div>
    </section>
  );
}

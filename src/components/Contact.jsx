"use client";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const { h2: MotionH2, form: MotionForm, button: MotionButton, a: MotionA } = motion;

export default function Contact() {
  return (
    <section id="contact" className="section">
      {/* Heading */}
      <MotionH2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-6 text-center gradient-text"
      >
        Contact Me
      </MotionH2>

      <p className="text-neutral-600 dark:text-neutral-300 mb-6 text-center text-sm sm:text-base">
        Let’s connect! You can reach me via email, socials, or this form.
      </p>

      {/* Social Links */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8">
        <MotionA
          href="mailto:sagnikmallick9749@gmail.com"
          aria-label="Email me"
          whileHover={{ scale: 1.2 }}
          className="p-2 text-red-600 text-3xl hover:drop-shadow-md rounded-lg transition"
        >
          <FaEnvelope />
        </MotionA>
        <MotionA
          href="https://www.linkedin.com/in/sagnik-mallick-40691a2a7"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit LinkedIn profile"
          whileHover={{ scale: 1.2 }}
          className="p-2 text-blue-600 text-3xl hover:drop-shadow-md rounded-lg transition"
        >
          <FaLinkedin />
        </MotionA>
        <MotionA
          href="https://github.com/your-github"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit GitHub profile"
          whileHover={{ scale: 1.2 }}
          className="p-2 text-gray-800 dark:text-gray-200 text-3xl hover:drop-shadow-md rounded-lg transition"
        >
          <FaGithub />
        </MotionA>
      </div>

      {/* Contact Form */}
      <MotionForm
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full mx-auto grid gap-4 text-left"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Message sent! (Integrate EmailJS or backend for real emails)");
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="w-full p-3 rounded-xl border border-gray-300 dark:border-white/10 bg-white/70 dark:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-xl border border-gray-300 dark:border-white/10 bg-white/70 dark:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows={4}
          className="w-full p-3 rounded-xl border border-gray-300 dark:border-white/10 bg-white/70 dark:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-blue-500 sm:rows-5"
          required
        />
        <MotionButton
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full sm:w-auto px-5 py-2 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition"
        >
          Send Message
        </MotionButton>
      </MotionForm>
    </section>
  );
}

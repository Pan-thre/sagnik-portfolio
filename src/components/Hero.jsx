"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const { h1: MotionH1, div: MotionDiv } = motion;

export default function Hero() {
  return (
    <section className="section relative flex items-center justify-center min-h-[85vh] sm:min-h-screen">
      <div className="text-center px-4 sm:px-0">
        <MotionH1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Hi, I'm <span className="gradient-text">Sagnik Mallick</span>
        </MotionH1>

        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-300"
        >
          <TypeAnimation
            sequence={[
              "Web Development Aspirant",
              1500,
              "MERN Stack Enthusiast",
              1500,
              "Cybersecurity Learner",
              1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </MotionDiv>
      </div>
    </section>
  );
}

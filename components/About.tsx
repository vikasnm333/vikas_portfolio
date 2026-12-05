"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="section"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
        }}
      >
        <h2 className="text-5xl font-bold mb-10">
          About Me
        </h2>

        <div className="glass p-8 md:p-12">

          <p
            className="
            text-gray-300
            leading-8
            text-lg
            "
          >
            {profile.summary}
          </p>

          <div
            className="
            mt-10
            grid
            md:grid-cols-3
            gap-6
            "
          >

            <div className="glass p-6">

              <h3 className="font-bold text-cyan-400">
                Education
              </h3>

              <p className="mt-3">
                RR Institute of Technology
              </p>

              <p>
                CSE
              </p>

              <p>
                CGPA 7.3
              </p>

            </div>

            <div className="glass p-6">

              <h3 className="font-bold text-cyan-400">
                Languages
              </h3>

              <p className="mt-3">
                English
              </p>

              <p>
                Kannada
              </p>

              <p>
                Hindi
              </p>

              <p>
                Telugu
              </p>

            </div>

            <div className="glass p-6">

              <h3 className="font-bold text-cyan-400">
                Interests
              </h3>

              <p className="mt-3">
                Coding
              </p>

              <p>
                Cricket
              </p>

              <p>
                eSports
              </p>

            </div>

          </div>

        </div>

      </motion.div>
    </section>
  );
}

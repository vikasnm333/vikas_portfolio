"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
        }}
      >
        <h2 className="text-5xl font-bold mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <motion.div
            whileHover={{
              y: -8,
            }}
            className="glass p-6"
          >
            <h3 className="text-cyan-400 font-bold mb-4">
              Programming
            </h3>

            {skills.programming.map((skill) => (
              <p key={skill}>{skill}</p>
            ))}
          </motion.div>

          <motion.div
            whileHover={{
              y: -8,
            }}
            className="glass p-6"
          >
            <h3 className="text-cyan-400 font-bold mb-4">
              Web
            </h3>

            {skills.web.map((skill) => (
              <p key={skill}>{skill}</p>
            ))}
          </motion.div>

          <motion.div
            whileHover={{
              y: -8,
            }}
            className="glass p-6"
          >
            <h3 className="text-cyan-400 font-bold mb-4">
              Tools
            </h3>

            {skills.tools.map((skill) => (
              <p key={skill}>{skill}</p>
            ))}
          </motion.div>

          <motion.div
            whileHover={{
              y: -8,
            }}
            className="glass p-6"
          >
            <h3 className="text-cyan-400 font-bold mb-4">
              Core Concepts
            </h3>

            {skills.core.map((skill) => (
              <p key={skill}>{skill}</p>
            ))}
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

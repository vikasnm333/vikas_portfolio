"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section
      id="education"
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
        <h2 className="text-5xl font-bold mb-12">
          Education
        </h2>

        <div className="glass p-10">

          <h3 className="text-3xl font-bold">
            {education.degree}
          </h3>

          <p className="text-cyan-400 mt-2">
            {education.branch}
          </p>

          <div className="mt-6 space-y-2 text-gray-300">

            <p>
              🏫 {education.college}
            </p>

            <p>
              🎓 VTU Belagavi
            </p>

            <p>
              📊 CGPA : {education.cgpa}
            </p>

          </div>

        </div>
      </motion.div>
    </section>
  );
}

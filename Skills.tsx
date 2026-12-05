"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-5xl font-bold mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Programming", items: skills.programming },
            { title: "Web", items: skills.web },
            { title: "Tools", items: skills.tools },
            { title: "Core Concepts", items: skills.core },
          ].map((group) => (
            <motion.div
              key={group.title}
              whileHover={{ y: -8 }}
              className="glass p-6"
            >
              <h3 className="text-cyan-400 font-bold mb-4">
                {group.title}
              </h3>

              {group.items.map((skill) => (
                <p key={skill}>{skill}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

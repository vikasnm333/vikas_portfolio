"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section
      id="projects"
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
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{
                y: -8,
              }}
              className="
                glass
                p-8
                card-hover
              "
            >
              <div
                className="
                h-40
                rounded-xl
                mb-6
                bg-gradient-to-r
                from-cyan-500/20
                to-purple-500/20
                "
              />

              <h3
                className="
                text-2xl
                font-bold
                "
              >
                {project.title}
              </h3>

              <p
                className="
                text-cyan-400
                mt-3
                "
              >
                {project.tech}
              </p>

              <p
                className="
                text-gray-300
                mt-4
                leading-7
                "
              >
                {project.description}
              </p>
            </motion.div>
          ))}

        </div>
      </motion.div>
    </section>
  );
}
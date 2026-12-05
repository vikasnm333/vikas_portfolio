"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/data";

export default function Timeline() {
  return (
    <section
      className="section"
      id="timeline"
    >
      <h2 className="text-5xl font-bold mb-12">
        Career Journey
      </h2>

      <div className="relative border-l border-cyan-400 pl-8 space-y-10">

        {timeline.map((step, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
            }}
            className="relative"
          >
            <div
              className="
              absolute
              -left-[41px]
              top-2
              w-4
              h-4
              rounded-full
              bg-cyan-400
              "
            />

            <div className="glass p-6">
              <h3
                className="
                text-xl
                font-bold
                text-cyan-400
                "
              >
                {step.title}
              </h3>

              <p
                className="
                mt-3
                text-gray-300
                "
              >
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}


"use client";

import { profile } from "@/lib/data";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      justify-center
      relative
      overflow-hidden
      px-6
      "
    >
      {/* Glow Background */}

      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full" />

      <div
        className="
        max-w-7xl
        w-full
        mx-auto
        grid
        lg:grid-cols-2
        gap-16
        items-center
        "
      >
        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 uppercase tracking-[3px] mb-3">
            Software Developer
          </p>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            "
          >
            {profile.name}
          </h1>

          <p
            className="
            text-xl
            md:text-2xl
            text-cyan-400
            mt-4
            "
          >
            {profile.tagline}
          </p>

          <p
            className="
            mt-8
            text-gray-300
            max-w-xl
            leading-8
            "
          >
            {profile.summary}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="
              bg-cyan-400
              text-black
              px-6
              py-3
              rounded-xl
              font-semibold
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
              border
              border-cyan-400
              px-6
              py-3
              rounded-xl
              "
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="relative"
          >
            {/* Ring */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
              absolute
              inset-0
              scale-110
              border
              border-cyan-500/30
              rounded-full
              "
            />

            {/* Image */}

            <Image
              src="/WhatsApp%20Image%202026-12-05%20at%2011.02.55%20AM.jpeg"
              alt="Vikas N M"
              width={380}
              height={380}
              priority
              className="
              rounded-full
              object-cover
              border-4
              border-cyan-400
              shadow-[0_0_50px_rgba(6,182,212,0.5)]
              "
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

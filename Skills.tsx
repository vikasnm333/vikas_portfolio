"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { container, item, SectionHeading, viewportOnce } from "./components/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Skills" subtitle="Technologies and concepts I work with" />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.title}
                variants={item}
                whileHover={{ y: -8 }}
                className="glass rounded-3xl p-6 transition-colors hover:border-cyan-400/40"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-500/30 text-xl text-cyan-300">
                    <GroupIcon aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((s) => {
                    const Icon = s.icon;
                    return (
                      <li
                        key={s.name}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10"
                      >
                        <Icon className="text-cyan-300" aria-hidden="true" />
                        {s.name}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

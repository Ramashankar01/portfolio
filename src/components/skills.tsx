"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/badge";

export function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Capabilities" title="Skills" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="card-surface rounded-2xl p-5 transition-shadow duration-300 hover:shadow-lg hover:shadow-black/5 hover:border-accent/40 border"
            >
              <h3 className="mb-3 font-mono text-sm font-semibold text-accent">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

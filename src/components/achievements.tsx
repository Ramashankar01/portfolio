"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function Achievements() {
  return (
    <section id="achievements" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Highlights" title="Achievements" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {achievements.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-surface rounded-2xl p-5 sm:p-6"
            >
              <Trophy size={18} className="mb-3 text-accent" />
              <p className="text-sm leading-relaxed text-muted">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

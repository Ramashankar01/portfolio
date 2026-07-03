"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function Certifications() {
  return (
    <section id="certifications" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Credentials" title="Certifications" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card-surface flex gap-3 rounded-2xl p-5 sm:p-6"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Award size={16} />
              </span>
              <div>
                <h3 className="text-base font-semibold">{cert.title}</h3>
                <p className="font-mono text-xs text-muted">{cert.period}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {cert.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function Education() {
  return (
    <section id="education" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Academics" title="Education" />
        <div className="space-y-4">
          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card-surface flex flex-wrap items-start justify-between gap-3 rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <GraduationCap size={16} />
                </span>
                <div>
                  <h3 className="text-base font-semibold sm:text-lg">
                    {item.degree}
                  </h3>
                  <p className="text-sm text-muted">{item.institute}</p>
                </div>
              </div>
              <div className="text-right">
                {item.period && (
                  <p className="font-mono text-xs text-muted">
                    {item.period}
                  </p>
                )}
                <p className="mt-1 text-sm font-medium text-accent">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

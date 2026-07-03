"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Career" title="Experience" />
        <div className="relative space-y-8 before:absolute before:left-[17px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border sm:before:left-[19px]">
          {experience.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative pl-12 sm:pl-14"
            >
              <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-accent ring-4 ring-background sm:h-10 sm:w-10">
                <Briefcase size={16} />
              </span>

              <div className="card-surface rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{item.role}</h3>
                    <p className="text-sm text-muted">{item.org}</p>
                  </div>
                  <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { about, personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Introduction" title="About Me" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="card-surface rounded-2xl p-6 sm:p-8"
        >
          <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {about}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} className="text-accent" />
              {personal.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Github, Lock, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/badge";
import { SpotlightCard } from "@/components/spotlight-card";

export function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Selected Work" title="Projects" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard className="card-surface flex h-full flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-black/10 hover:border-accent/40 border">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-snug">
                    {project.title}
                  </h3>
                  {project.links.github ? (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border transition-colors hover:bg-background"
                    >
                      <Github size={14} />
                    </a>
                  ) : (
                    <span
                      title={project.status}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-muted"
                    >
                      <Lock size={14} />
                    </span>
                  )}
                </div>

                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-xs text-muted">
                    {project.status}
                  </span>
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                    >
                      View Repo
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

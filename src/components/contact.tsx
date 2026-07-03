"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

const contactLinks = [
  {
    icon: Mail,
    label: personal.email,
    href: `mailto:${personal.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: personal.phone,
    href: `tel:${personal.phone}`,
    external: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    href: personal.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: "GitHub Profile",
    href: personal.github,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading eyebrow="Get In Touch" title="Contact" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="card-surface rounded-2xl p-6 sm:p-8"
        >
          <p className="max-w-2xl text-base text-muted">
            Open to internships, full-stack roles, and cybersecurity
            opportunities. Feel free to reach out through any channel below.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors hover:border-accent/50 hover:bg-surface"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <link.icon size={16} />
                </span>
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} className="text-accent" />
            {personal.location}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

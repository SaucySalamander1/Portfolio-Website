"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { experience } from "@/data/experience";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconBriefcase,
  IconCalendar,
  IconCheck,
  IconSparkles,
  IconBulb,
} from "@tabler/icons-react";

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeExperience = experience[activeIndex];

  return (
    <Section id="experience">
      <FadeIn>
        <div className="relative">
          {/* Background Glow */}
          <div
            className="
              pointer-events-none
              absolute
              -left-20
              top-20
              h-72
              w-72
              rounded-full
              bg-[var(--accent)]
              opacity-10
              blur-[120px]
            "
          />

          <SectionHeading
            number="03"
            title="Experience"
          />

          {/* Intro */}
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              My professional journey has allowed me to work across
              software development, client-facing roles, and independent
              projects. Each experience has contributed to both my
              technical growth and professional development.
            </p>

            <p>
              Today, my primary focus is building modern web
              applications, integrating AI-powered solutions, and
              developing secure, scalable systems that solve real-world
              problems.
            </p>
          </div>

          <div className="my-10 h-px bg-[var(--border)]" />

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Navigation */}
            <div className="flex overflow-x-auto lg:flex-col">
              {experience.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={`${item.company}-${item.role}`}
                    onClick={() => setActiveIndex(index)}
                    className={`
                      border-l-2
                      px-5
                      py-4
                      text-left
                      transition-all
                      duration-300

                      ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--text)]"
                          : "border-transparent text-[var(--muted)] hover:border-[var(--border)] hover:bg-[var(--surface)]/50 hover:text-[var(--text)]"
                      }
                    `}
                  >
                    <div className="whitespace-nowrap font-medium">
                      {item.company}
                    </div>

                    <div className="mt-1 text-sm opacity-80">
                      {item.role}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Experience Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{
                  duration: 0.25,
                  ease: "easeOut",
                }}
                className="
                  relative
                  overflow-hidden
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--surface)]
                  p-8
                "
              >
                {/* Background Text */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    right-4
                    top-2
                    hidden
                    text-7xl
                    font-black
                    uppercase
                    tracking-tight
                    text-[var(--text)]
                    opacity-[0.03]
                    lg:block
                  "
                >
                  {activeExperience.role.split(" ")[0]}
                </div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <IconBriefcase
                          size={18}
                          className="text-[var(--accent)]"
                        />

                        <h3 className="text-2xl font-semibold text-[var(--text)]">
                          {activeExperience.role}
                        </h3>
                      </div>

                      <p className="mt-3 text-lg text-[var(--muted)]">
                        {activeExperience.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                      <IconCalendar size={15} />
                      {activeExperience.duration}
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="mt-6 max-w-3xl leading-relaxed text-[var(--muted)]">
                    {activeExperience.summary}
                  </p>

                  {/* Technologies */}
                  <div className="mt-8">
                    <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                      Technologies & Tools
                    </h4>

                    <div className="flex flex-wrap gap-3">
                      {activeExperience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="
                            rounded-full
                            border
                            border-[var(--border)]
                            bg-[var(--bg)]
                            px-3
                            py-1.5
                            text-sm
                            text-[var(--text)]
                            transition-all
                            duration-300
                            hover:-translate-y-0.5
                            hover:border-[var(--accent)]
                            hover:text-[var(--accent)]
                          "
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlight */}
                  <div
                    className="
                      mt-8
                      rounded-xl
                      border
                      border-[var(--accent)]/20
                      bg-[var(--accent)]/5
                      p-5
                    "
                  >
                    <div className="flex items-start gap-3">
                      <IconSparkles
                        size={18}
                        className="mt-0.5 shrink-0 text-[var(--accent)]"
                      />

                      <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                          Key Highlight
                        </p>

                        <p className="leading-relaxed text-[var(--text)]">
                          {activeExperience.highlight}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contributions */}
                  <div className="mt-10">
                    <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                      Key Contributions
                    </h4>

                    <div className="space-y-4">
                      {activeExperience.description.map((item) => (
                        <div
                          key={item}
                          className="flex gap-3"
                        >
                          <IconCheck
                            size={18}
                            className="mt-1 shrink-0 text-[var(--accent)]"
                          />

                          <p className="leading-relaxed text-[var(--text)]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* What I Learned */}
                  <div className="mt-10">
                    <h4 className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                      <IconBulb size={14} />
                      What I Learned
                    </h4>

                    <div className="space-y-3">
                      {activeExperience.learned.map((item) => (
                        <div
                          key={item}
                          className="flex gap-3"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />

                          <p className="text-[var(--muted)]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Transition to Projects */}
          <div
            className="
              mt-12
              rounded-xl
              border
              border-[var(--border)]
              bg-[var(--surface)]
              p-6
            "
          >
            <p className="leading-relaxed text-[var(--muted)]">
              Beyond professional experience, I continuously build
              independent projects to explore AI, cybersecurity, modern
              web technologies, and scalable software systems. These
              projects allow me to experiment, learn, and transform
              ideas into practical solutions.
            </p>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
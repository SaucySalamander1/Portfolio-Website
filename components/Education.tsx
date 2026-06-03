import { education, learning } from "@/data/education";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconSchool,
  IconSparkles,
  IconCalendar,
} from "@tabler/icons-react";

export default function Education() {
  return (
    <Section id="education">
      <FadeIn>
        <div className="relative">
          {/* Background Glow */}
          <div
            className="
              absolute
              -right-20
              top-10
              h-72
              w-72
              rounded-full
              bg-[var(--accent)]
              opacity-10
              blur-[120px]
              pointer-events-none
            "
          />

          <SectionHeading
            number="02"
            title="Education"
          />

          {/* Intro */}
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              My academic journey has provided a strong foundation in
              computer science, software engineering, algorithms, and
              problem solving.
            </p>

            <p>
              Beyond formal education, I continuously invest in learning
              emerging technologies. Over the past several months, I
              have focused heavily on Agentic AI, Prompt Engineering,
              AI-powered workflows, cybersecurity, and scalable web
              systems.
            </p>
          </div>

          <div className="my-10 h-px bg-[var(--border)]" />

          {/* Academic Journey */}
          <div>
            <h3 className="mb-8 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              Academic Journey
            </h3>

            <div className="relative ml-3">
              {/* Timeline Line */}
              <div
                className="
                  absolute
                  left-[10px]
                  top-0
                  bottom-0
                  w-px
                  bg-[var(--border)]
                "
              />

              <div className="space-y-10">
                {education.map((item) => (
                  <div
                    key={`${item.institution}-${item.degree}`}
                    className="relative pl-12"
                  >
                    {/* Timeline Dot */}
                    <div
                      className="
                        absolute
                        left-0
                        top-2
                        h-5
                        w-5
                        rounded-full
                        border-4
                        border-[var(--bg)]
                        bg-[var(--accent)]
                      "
                    />

                    <div
                      className="
                        rounded-xl
                        border
                        border-[var(--border)]
                        bg-[var(--surface)]
                        p-6
                        transition-all
                        duration-300
                        hover:border-[var(--accent)]
                        hover:-translate-y-1
                      "
                    >
                      <div className="flex flex-col gap-4 md:flex-row md:justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <IconSchool
                              size={18}
                              className="text-[var(--accent)]"
                            />

                            <h4 className="text-xl font-semibold text-[var(--text)]">
                              {item.institution}
                            </h4>
                          </div>

                          <p className="mt-3 text-[var(--muted)]">
                            {item.degree}
                          </p>
                        </div>

                        {item.duration && (
                          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                            <IconCalendar size={15} />
                            {item.duration}
                          </div>
                        )}
                      </div>

                      {(item.result || item.status) && (
                        <div className="mt-5 flex flex-wrap gap-3">
                          {item.status && (
                            <span
                              className="
                                rounded-lg
                                bg-[var(--accent)]/10
                                px-3
                                py-2
                                text-sm
                                text-[var(--accent)]
                              "
                            >
                              {item.status}
                            </span>
                          )}

                          {item.result && (
                            <span
                              className="
                                rounded-lg
                                border
                                border-[var(--border)]
                                px-3
                                py-2
                                text-sm
                                text-[var(--text)]
                              "
                            >
                              {item.result}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Continuous Learning */}
          <div className="mt-16">
            <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              <IconSparkles size={16} />
              Continuous Learning
            </h3>

            <div className="flex flex-wrap gap-3">
              {learning.map((item) => (
                <div
                  key={item}
                  className="
                    rounded-full
                    border
                    border-[var(--border)]
                    bg-[var(--surface)]
                    px-4
                    py-2
                    text-sm
                    text-[var(--text)]
                    transition-all
                    duration-300
                    hover:border-[var(--accent)]
                    hover:text-[var(--accent)]
                  "
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
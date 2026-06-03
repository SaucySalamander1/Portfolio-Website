import { projects } from "@/data/projects";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconArrowUpRight,
  IconBrandGithub,
  IconSparkles,
} from "@tabler/icons-react";

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <Section id="projects">
      <FadeIn>
        <div className="relative">
          {/* Background Glow */}
          <div
            className="
              pointer-events-none
              absolute
              -right-20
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
            number="04"
            title="Projects"
          />

          {/* Intro */}
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              I enjoy building products that combine software engineering,
              artificial intelligence, cybersecurity, and problem solving.
            </p>

            <p>
              These projects represent both academic exploration and
              real-world development experience across multiple domains.
            </p>
          </div>

          <div className="my-10 h-px bg-[var(--border)]" />

          {/* Featured Projects */}
          <div>
            <h3 className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              <IconSparkles size={16} />
              Featured Projects
            </h3>

            <div
              className="
                flex
                gap-8
                overflow-x-auto
                no-scrollbar
                snap-x
                snap-mandatory
                pb-4
              "
            >
              {featuredProjects.map((project) => (
                <article
                  key={project.title}
                  className="
                    group

                    snap-center
                    shrink-0

                    w-[92%]
                    md:w-[85%]
                    lg:w-[75%]

                    min-h-[540px]

                    rounded-xl
                    border
                    border-[var(--border)]
                    bg-[var(--surface)]
                    p-8

                    transition-all
                    duration-300

                    hover:-translate-y-1
                    hover:border-[var(--accent)]
                  "
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      {/* Category */}
                      <span
                        className="
                          inline-flex
                          rounded-full
                          bg-[var(--accent)]/10
                          px-3
                          py-1

                          text-xs
                          font-medium
                          uppercase
                          tracking-widest

                          text-[var(--accent)]
                        "
                      >
                        {project.category}
                      </span>

                      {/* Title */}
                      <h3
                        className="
                          mt-5
                          text-3xl
                          font-semibold
                          text-[var(--text)]

                          transition-colors
                          duration-300

                          group-hover:text-[var(--accent)]
                        "
                      >
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-6 max-w-3xl leading-relaxed text-[var(--muted)]">
                        {project.description}
                      </p>

                      {/* Role */}
                      <div className="mt-8">
                        <h4
                          className="
                            mb-3
                            text-xs
                            font-semibold
                            uppercase
                            tracking-widest
                            text-[var(--muted)]
                          "
                        >
                          Role
                        </h4>

                        <p className="text-[var(--text)]">
                          {project.role}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-8">
                        <h4
                          className="
                            mb-4
                            text-xs
                            font-semibold
                            uppercase
                            tracking-widest
                            text-[var(--muted)]
                          "
                        >
                          Technologies
                        </h4>

                        <div className="flex flex-wrap gap-3">
                          {project.tech.map((tech) => (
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
                              "
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mt-8">
                        <h4
                          className="
                            mb-4
                            text-xs
                            font-semibold
                            uppercase
                            tracking-widest
                            text-[var(--muted)]
                          "
                        >
                          Key Features
                        </h4>

                        <div className="space-y-3">
                          {project.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex gap-3"
                            >
                              <span
                                className="
                                  mt-2
                                  h-1.5
                                  w-1.5
                                  rounded-full
                                  bg-[var(--accent)]
                                "
                              />

                              <p className="text-[var(--muted)]">
                                {feature}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-10 flex gap-4">
                      {project.github !== "#" && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex
                            items-center
                            gap-2

                            rounded-lg
                            border
                            border-[var(--border)]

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
                          <IconBrandGithub size={16} />
                          GitHub
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex
                            items-center
                            gap-2

                            rounded-lg
                            bg-[var(--accent)]

                            px-4
                            py-2

                            text-sm
                            font-medium

                            text-[var(--bg)]
                          "
                        >
                          Live Demo
                          <IconArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-4 text-sm text-[var(--muted)]">
              Swipe or scroll horizontally to explore featured work.
            </p>
          </div>

          {/* Other Projects */}
          <div className="mt-20">
            <h3 className="mb-8 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              Other Projects
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              {otherProjects.map((project) => (
                <article
                  key={project.title}
                  className="
                    rounded-xl
                    border
                    border-[var(--border)]
                    bg-[var(--surface)]
                    p-6

                    transition-all
                    duration-300

                    hover:-translate-y-1
                    hover:border-[var(--accent)]
                  "
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-[var(--text)]">
                      {project.title}
                    </h4>

                    <span className="text-xs text-[var(--muted)]">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-md
                          border
                          border-[var(--border)]
                          px-2
                          py-1
                          text-xs
                          text-[var(--muted)]
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-5
                      inline-flex
                      items-center
                      gap-2

                      text-sm
                      text-[var(--accent)]
                    "
                  >
                    <IconBrandGithub size={15} />
                    Repository
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* View All Projects */}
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
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h4 className="font-semibold text-[var(--text)]">
                  Interested in more projects?
                </h4>

                <p className="mt-2 text-[var(--muted)]">
                  Explore additional repositories, experiments,
                  and academic work on GitHub.
                </p>
              </div>

              <a
                href="https://github.com/SaucySalamander1"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2

                  rounded-lg
                  border
                  border-[var(--border)]

                  px-5
                  py-3

                  text-sm
                  font-medium

                  transition-all
                  duration-300

                  hover:border-[var(--accent)]
                  hover:text-[var(--accent)]
                "
              >
                View All Projects
                <IconArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
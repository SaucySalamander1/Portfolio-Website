"use client";

import type { Skills } from "@/types/skills";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconTrophy,
  IconExternalLink,
  IconCode,
  IconShield,
  IconBrain,
} from "@tabler/icons-react";

import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiC,
  SiAssemblyscript,
  SiMysql,
  SiWordpress,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiNestjs,
  SiMongodb,
  SiFirebase,
  SiOpenaigym,
  SiGit,
  SiGithub,
  SiVscodium,
  SiFigma,
  SiPostman,
  SiLinux,
} from "@icons-pack/react-simple-icons";

const categorySkills: {
  key: keyof Skills;
  label: string;
  items: { name: string; icon: React.ReactNode }[];
}[] = [
  {
    key: "languages",
    label: "Languages",
    items: [
      { name: "Python", icon: <SiPython size={28} /> },
      { name: "JavaScript", icon: <SiJavascript size={28} /> },
      { name: "TypeScript", icon: <SiTypescript size={28} /> },
      { name: "C", icon: <SiC size={28} /> },
      { name: "SQL", icon: <SiMysql size={28} /> },
      { name: "Assembly", icon: <SiAssemblyscript size={28} /> },
      { name: "WordPress", icon: <SiWordpress size={28} /> },
    ],
  },
  {
    key: "frontend",
    label: "Frontend",
    items: [
      { name: "React", icon: <SiReact size={28} /> },
      { name: "Next.js", icon: <SiNextdotjs size={28} /> },
      { name: "TailwindCSS", icon: <SiTailwindcss size={28} /> },
      { name: "HTML", icon: <SiHtml5 size={28} /> },
      { name: "CSS", icon: <SiCss size={28} /> },
      { name: "TypeScript", icon: <SiTypescript size={28} /> },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", icon: <SiNodedotjs size={28} /> },
      { name: "Express.js", icon: <SiExpress size={28} /> },
      { name: "Django", icon: <SiDjango size={28} /> },
      { name: "NestJS", icon: <SiNestjs size={28} /> },
    ],
  },
  {
    key: "databases",
    label: "Databases",
    items: [
      { name: "MongoDB", icon: <SiMongodb size={28} /> },
      { name: "MySQL", icon: <SiMysql size={28} /> },
      { name: "Firebase", icon: <SiFirebase size={28} /> },
      { name: "NoSQL", icon: <SiMongodb size={28} /> },
    ],
  },
  {
    key: "ai",
    label: "AI & ML",
    items: [
      { name: "OpenAI APIs", icon: <SiOpenaigym size={28} /> },
      { name: "Prompt Eng.", icon: <IconBrain size={28} /> },
      { name: "LLM Integration", icon: <IconBrain size={28} /> },
      { name: "Agentic AI", icon: <IconBrain size={28} /> },
      { name: "Machine Learning", icon: <IconBrain size={28} /> },
    ],
  },
  {
    key: "cybersecurity",
    label: "Cybersecurity",
    items: [
      { name: "Networking", icon: <IconShield size={28} /> },
      { name: "Web Security", icon: <IconShield size={28} /> },
      { name: "Linux", icon: <SiLinux size={28} /> },
      { name: "Fundamentals", icon: <IconShield size={28} /> },
    ],
  },
  {
    key: "tools",
    label: "Tools",
    items: [
      { name: "Git", icon: <SiGit size={28} /> },
      { name: "GitHub", icon: <SiGithub size={28} /> },
      { name: "VS Code", icon: <SiVscodium size={28} /> },
      { name: "Figma", icon: <SiFigma size={28} /> },
      { name: "Postman", icon: <SiPostman size={28} /> },
      { name: "Canva", icon: <IconCode size={28} /> },
    ],
  },
];

const leetcodeStats = {
  total: 79,
  easy: 59,
  medium: 19,
  hard: 1,
  profile: "https://leetcode.com/u/tEgQ87PIGi/",
};

export default function Skills() {
  return (
    <Section id="skills">
      <FadeIn>
        <div className="relative">

          {/* Background Glow */}
          <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-[var(--accent)] opacity-10 blur-[120px]" />

          <SectionHeading number="05" title="Skills" />

          {/* Intro */}
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              A broad and growing technical toolkit built through academic
              coursework, freelance projects, personal experiments, and
              self-directed learning.
            </p>
            <p>
              Currently deepening expertise in cybersecurity, LLMs, and
              agentic AI systems while maintaining strong full-stack
              development fundamentals.
            </p>
          </div>

          <div className="my-10 h-px bg-[var(--border)]" />

          {/* Skill Categories */}
          <div className="space-y-10">
            {categorySkills.map(({ key, label, items }) => (
              <div key={key}>
                {/* Category Label */}
                <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  {label}
                </h3>

                {/* Icons Grid */}
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex w-[90px] flex-col items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                    >
                      <div className="text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                        {skill.icon}
                      </div>
                      <span className="text-center text-xs text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--text)]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 h-px bg-[var(--border)]" />
              </div>
            ))}
          </div>

          {/* Problem Solving */}
          <div className="mt-16">
            <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              <IconTrophy size={16} />
              Problem Solving
            </h3>

            <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:border-[var(--accent)]">
              <div className="flex flex-col gap-8 md:flex-row">

                {/* LeetCode */}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                      <IconCode size={20} className="text-[var(--accent)]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--text)]">
                        LeetCode
                      </h4>
                      <p className="font-mono text-xs text-[var(--muted)]">
                        @tEgQ87PIGi
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-4 gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[var(--accent)]">
                        {leetcodeStats.total}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[var(--muted)]">
                        Solved
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-400">
                        {leetcodeStats.easy}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[var(--muted)]">
                        Easy
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-yellow-400">
                        {leetcodeStats.medium}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[var(--muted)]">
                        Medium
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-red-400">
                        {leetcodeStats.hard}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[var(--muted)]">
                        Hard
                      </p>
                    </div>
                  </div>

                  <a
                    href={leetcodeStats.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <IconExternalLink size={15} />
                    View LeetCode Profile
                  </a>
                </div>

                {/* Divider */}
                <div className="hidden w-px bg-[var(--border)] md:block" />

                {/* Codeforces */}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                      <IconCode size={20} className="text-[var(--accent)]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--text)]">
                        Codeforces
                      </h4>
                      <p className="font-mono text-xs text-[var(--muted)]">
                        Coming soon
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                    Codeforces profile will be linked here. Focused on
                    competitive programming, algorithm design, and
                    problem-solving under constraints.
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </FadeIn>
    </Section>
  );
}
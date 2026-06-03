import { personal } from "@/data/personal";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconRobot,
  IconShieldLock,
  IconLayersSubtract,
  IconBrain,
  IconLayoutGrid,
  IconDownload,
} from "@tabler/icons-react";

const focusAreas = [
  { label: "AI Agents & Workflows", icon: IconRobot },
  { label: "Cybersecurity", icon: IconShieldLock },
  { label: "Full Stack Development", icon: IconLayersSubtract },
  { label: "Machine Learning", icon: IconBrain },
];

const facts = [
  { label: "Location", value: "Dhaka, Bangladesh" },
  { label: "Education", value: "BRAC University" },
  { label: "Current Role", value: "Remote Web Developer" },
  { label: "Focus", value: "AI + Cybersecurity" },
];

export default function About() {
  return (
    <Section id="about">
      <FadeIn>
        <SectionHeading number="01" title="About Me" />

        {/* Bio */}
        <div className="max-w-3xl space-y-6 text-[var(--muted)] leading-relaxed text-lg">
          <p>
            My name is{" "}
            <span className="text-[var(--text)] font-semibold">
              {personal.nickname}
            </span>
            , and I'm a Computer Science student who enjoys building
            software at the intersection of{" "}
            <span className="text-[var(--accent)] font-medium">
              web development
            </span>
            ,{" "}
            <span className="text-[var(--accent)] font-medium">
              artificial intelligence
            </span>
            , and{" "}
            <span className="text-[var(--accent)] font-medium">
              cybersecurity
            </span>
            .
          </p>

          <p>
            Over the years, I've worked on everything from low-level
            programming in{" "}
            <span className="text-[var(--text)] font-semibold">
              8086 Assembly
            </span>{" "}
            to full-stack MERN applications and AI-powered platforms. I
            enjoy understanding how technology works beneath the surface
            — then applying that knowledge to solve real-world problems.
          </p>

          <p>
            Currently, I'm working as a{" "}
            <span className="text-[var(--text)] font-semibold">
              remote web developer
            </span>{" "}
            while exploring AI integrations, agentic workflows, and
            cybersecurity. My long-term goal is to build intelligent,
            secure systems that create meaningful impact.
          </p>

          <p>
            Outside of coding, I enjoy football, leadership activities,
            learning emerging technologies, and preparing for future
            research opportunities.
          </p>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-[var(--border)]" />

        {/* Current Focus */}
        <div className="mt-14">
          <h3 className="mb-6 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            Current Focus
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:border-[var(--accent)] hover:-translate-y-1"
              >
                <Icon size={20} className="shrink-0 text-[var(--accent)]" />
                <span className="text-sm font-medium text-[var(--text)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Facts */}
        <div className="mt-10">
          <h3 className="mb-6 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            Quick Facts
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ label, value }) => (
              <Fact key={label} label={label} value={value} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition-opacity duration-200 hover:opacity-85"
          >
            <IconLayoutGrid size={16} />
            See my work
          </a>

          <a
            href="/cv.pdf"
            download
            className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <IconDownload size={16} />
            Download CV
          </a>
        </div>
      </FadeIn>
    </Section>
  );
}

function Fact({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{ borderLeftColor: "var(--accent)", borderLeftWidth: "2px" }}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
    >
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
        {label}
      </p>
      <p className="mt-2 font-medium text-[var(--text)]">{value}</p>
    </div>
  );
}
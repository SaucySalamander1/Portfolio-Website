"use client";

import type { Volunteering } from "@/types/volunteering";
import { volunteering } from "@/data/volunteering";
import { discordInvite } from "@/lib/constants";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconBrandDiscord,
  IconUsers,
  IconCalendar,
  IconHeartHandshake,
  IconCheck,
  IconTrophy,
  IconArrowUpRight,
} from "@tabler/icons-react";

const discordTopics = [
  "AI",
  "Cybersecurity",
  "Technology",
  "Business",
  "Startups",
  "Networking",
];

const footballStats = [
  { value: "5,000+", label: "Members" },
  { value: "7–8", label: "Years Active" },
  { value: "2×", label: "Cup Wins" },
];

const featuredOrg = "Football Club";

export default function Community() {
  const featured = volunteering.find(
    (item) => item.organization === featuredOrg
  );
  const others = volunteering.filter(
    (item) => item.organization !== featuredOrg
  );

  return (
    <Section id="community">
      <FadeIn>
        <div className="relative">

          {/* Background Glow */}
          <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-[var(--accent)] opacity-10 blur-[120px]" />

          <SectionHeading number="06" title="Community & Volunteering" />

          {/* Intro */}
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              Beyond academics and professional work, I enjoy connecting
              with people, exchanging ideas, and contributing to
              communities that encourage growth, learning, and collaboration.
            </p>
            <p>
              Whether through volunteering, leadership, or sports, I believe
              meaningful communities create opportunities that extend far
              beyond individual achievements.
            </p>
          </div>

          <div className="my-10 h-px bg-[var(--border)]" />

          {/* ── Discord Community Card ── */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              <IconBrandDiscord size={16} />
              Community Hub
            </h3>

            <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:border-[var(--accent)]">
              <div className="flex flex-col gap-6 md:flex-row md:items-start">

                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 transition-colors duration-300 group-hover:bg-[var(--accent)]/20">
                  <IconBrandDiscord size={28} className="text-[var(--accent)]" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <h4 className="text-2xl font-semibold text-[var(--text)]">
                      Discord Community
                    </h4>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                      Open to Join
                    </span>
                  </div>

                  <p className="mt-4 leading-relaxed text-[var(--muted)]">
                    A growing community focused on technology, artificial
                    intelligence, cybersecurity, entrepreneurship, and
                    continuous learning. Members exchange ideas, collaborate
                    on projects, explore opportunities, and connect with
                    like-minded individuals.
                  </p>

                  {/* Topic Tags */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {discordTopics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--text)]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Join Button */}
                  <a
                    href={discordInvite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--bg)] transition-opacity duration-300 hover:opacity-90"
                  >
                    <IconBrandDiscord size={18} />
                    Join Community
                    <IconArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Featured Card — Football Club ── */}
          {featured && (
            <div className="mt-16">
              <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                <IconUsers size={16} />
                Leadership
              </h3>

              <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]">

                {/* Top Row */}
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                      <IconUsers size={12} />
                      Community
                    </span>
                    <h4 className="mt-3 text-2xl font-semibold text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {featured.organization}
                    </h4>
                    <p className="mt-1 font-mono text-sm text-[var(--accent)]">
                      {featured.role}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <IconCalendar size={15} />
                    {featured.duration}
                  </div>
                </div>

                {/* Stats Row */}
                <div className="mt-8 grid grid-cols-3 gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6">
                  {footballStats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-3xl font-bold text-[var(--accent)]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[var(--muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="mt-6 leading-relaxed text-[var(--muted)]">
                  {featured.description}
                </p>

                {/* Achievements */}
                {featured.achievements && featured.achievements.length > 0 && (
                  <div className="mt-8">
                    <h5 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                      <IconTrophy size={14} />
                      Highlights
                    </h5>
                    <div className="grid gap-3 md:grid-cols-2">
                      {featured.achievements.map((achievement: string) => (
                        <div key={achievement} className="flex gap-3">
                          <IconCheck size={16} className="mt-1 shrink-0 text-[var(--accent)]" />
                          <p className="text-sm leading-relaxed text-[var(--muted)]">
                            {achievement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Other Volunteering ── */}
          {others.length > 0 && (
            <div className="mt-10">
              <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                <IconHeartHandshake size={16} />
                Volunteering
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                {others.map((item: Volunteering) => (
                  <div
                    key={`${item.organization}-${item.role}`}
                    className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-semibold text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                          {item.organization}
                        </h4>
                        <p className="mt-1 font-mono text-sm text-[var(--accent)]">
                          {item.role}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                        <IconCalendar size={13} />
                        {item.duration}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>

                    {item.achievements && item.achievements.length > 0 && (
                      <div className="mt-5 space-y-2">
                        {item.achievements.map((achievement: string) => (
                          <div key={achievement} className="flex gap-2">
                            <IconCheck size={14} className="mt-1 shrink-0 text-[var(--accent)]" />
                            <p className="text-xs leading-relaxed text-[var(--muted)]">
                              {achievement}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </FadeIn>
    </Section>
  );
}
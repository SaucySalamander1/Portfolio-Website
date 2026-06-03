"use client";

import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";

import {
  IconMail,
  IconBrandLinkedin,
  IconArrowUpRight,
  IconMessageCircle,
} from "@tabler/icons-react";

export default function Contact() {
  return (
    <Section id="contact">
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
            number="07"
            title="Contact"
          />

          {/* Intro */}
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              Whether you're looking for a developer, collaborator,
              researcher, or simply want to discuss ideas, I'd be happy
              to connect.
            </p>

            <p>
              I'm always interested in conversations about software
              engineering, artificial intelligence, cybersecurity,
              startups, entrepreneurship, and emerging technologies.
            </p>
          </div>

          <div className="my-10 h-px bg-[var(--border)]" />

          {/* Contact Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Email */}
            <div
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
              <div className="flex items-center gap-3">
                <IconMail
                  size={20}
                  className="text-[var(--accent)]"
                />

                <h3 className="font-semibold text-[var(--text)]">
                  Email
                </h3>
              </div>

              <p className="mt-4 text-[var(--muted)]">
                Preferred method of communication for
                opportunities, collaborations, and inquiries.
              </p>

              <a
                href="mailto:Shees.mohammad.hossain.saud@gmail.com?subject=Portfolio%20Inquiry"
                className="
                  mt-5
                  inline-flex
                  items-center
                  gap-2

                  text-sm
                  text-[var(--accent)]

                  hover:underline
                "
              >
                Shees.mohammad.hossain.saud@gmail.com
                <IconArrowUpRight size={15} />
              </a>
            </div>

            {/* LinkedIn */}
            <div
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
              <div className="flex items-center gap-3">
                <IconBrandLinkedin
                  size={20}
                  className="text-[var(--accent)]"
                />

                <h3 className="font-semibold text-[var(--text)]">
                  LinkedIn
                </h3>
              </div>

              <p className="mt-4 text-[var(--muted)]">
                Connect professionally and stay updated on
                my projects, experiences, and future work.
              </p>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-5
                  inline-flex
                  items-center
                  gap-2

                  text-sm
                  text-[var(--accent)]

                  hover:underline
                "
              >
                View Profile
                <IconArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Main CTA */}
          <div
            className="
              mt-12
              rounded-xl
              border
              border-[var(--border)]
              bg-[var(--surface)]
              p-8
              text-center
            "
          >
            <div className="mx-auto max-w-2xl">
              <h3 className="text-2xl font-semibold text-[var(--text)]">
                Let's Build Something Meaningful
              </h3>

              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                If you have an opportunity, project, startup idea,
                research collaboration, or simply want to exchange
                ideas, feel free to reach out. I'm always open to
                meaningful conversations and new challenges.
              </p>

              <a
                href="mailto:Shees.mohammad.hossain.saud@gmail.com?subject=Portfolio%20Inquiry"
                className="
                  mt-8
                  inline-flex
                  items-center
                  gap-2

                  rounded-lg
                  bg-[var(--accent)]

                  px-6
                  py-3

                  text-sm
                  font-medium

                  text-[var(--bg)]

                  transition-opacity
                  duration-300

                  hover:opacity-90
                "
              >
                <IconMessageCircle size={18} />
                Contact Me
              </a>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-10 text-center">
            <p className="text-sm text-[var(--muted)]">
              Currently open to remote opportunities,
              collaborations, research initiatives,
              and innovative projects.
            </p>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
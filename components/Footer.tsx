"use client";

import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";

export default function Footer() {
  return (
    <footer
      className="
        mt-24
        border-t
        border-[var(--border)]
      "
    >
      <div
        className="
          mx-auto
          flex
          max-w-6xl
          flex-col
          gap-6
          px-6
          py-10

          md:flex-row
          md:items-center
          md:justify-between
        "
      >
        {/* Left */}
        <div>
          <p className="font-medium text-[var(--text)]">
            Mohammad Hossain Saud
          </p>

          <p className="mt-2 text-sm text-[var(--muted)]">
            Full Stack Developer · AI Enthusiast · Cybersecurity Learner
          </p>
        </div>

        {/* Center */}
        <div className="text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Mohammad Hossain Saud.
          All rights reserved.
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <a
            href="mailto:Shees.mohammad.hossain.saud@gmail.com"
            aria-label="Email"
            className="
              text-[var(--muted)]
              transition-colors
              duration-300
              hover:text-[var(--accent)]
            "
          >
            <IconMail size={20} />
          </a>

          <a
            href="https://github.com/SaucySalamander1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="
              text-[var(--muted)]
              transition-colors
              duration-300
              hover:text-[var(--accent)]
            "
          >
            <IconBrandGithub size={20} />
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="
              text-[var(--muted)]
              transition-colors
              duration-300
              hover:text-[var(--accent)]
            "
          >
            <IconBrandLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
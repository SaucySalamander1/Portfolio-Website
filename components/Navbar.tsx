"use client";

import Image from "next/image";
import { navLinks } from "@/lib/constants";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header
      className="
      fixed
      top-0
      left-0
      w-full
      z-50

      backdrop-blur-md

      border-b
      border-[var(--border)]
      "
    >
      <nav
        className="
        max-w-7xl
        mx-auto

        px-6
        md:px-8

        py-5

        flex
        items-center
        justify-between
        "
      >
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/images/logo.jpg"
            alt="Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
          />
        </div>

        {/* Right Side */}
        <div
          className="
          flex
          items-center
          gap-8
          "
        >
          <ul
            className="
            hidden
            md:flex
            items-center
            gap-8
            "
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="
                  text-sm
                  font-mono
                  hover:text-[var(--accent)]
                  transition
                  "
                >
                  <span className="text-[var(--accent)]">
                    {link.number}.
                  </span>{" "}
                  {link.title}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
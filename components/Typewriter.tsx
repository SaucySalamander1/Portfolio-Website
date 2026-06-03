"use client";

import { useEffect, useState } from "react";

const words = [
  "Remote Web Developer",
  "AI Integration Developer",
  "Cybersecurity Enthusiast",
  "Computer Science Student",
  "web development",
  "machine learning",
];

export default function Typewriter() {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] =
    useState(false);

  useEffect(() => {
    const currentWord =
      words[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(
            currentWord.substring(
              0,
              text.length + 1
            )
          );

          if (
            text === currentWord
          ) {
            setTimeout(
              () =>
                setIsDeleting(true),
              1200
            );
          }
        } else {
          setText(
            currentWord.substring(
              0,
              text.length - 1
            )
          );

          if (text === "") {
            setIsDeleting(false);

            setWordIndex(
              (prev) =>
                (prev + 1) %
                words.length
            );
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () =>
      clearTimeout(timeout);
  }, [
    text,
    isDeleting,
    wordIndex,
  ]);

  return (
    <h2
      className="
      mt-4
      min-h-[70px]

      text-3xl
      md:text-5xl

      font-semibold

      text-[var(--muted)]
      "
    >
      {text}

      <span
        className="
        text-[var(--accent)]
        animate-pulse
        "
      >
        |
      </span>
    </h2>
  );
}
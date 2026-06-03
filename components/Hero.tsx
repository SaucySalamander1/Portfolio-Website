import Image from "next/image";

import Container from "./ui/Container";
import Button from "./ui/Button";
import Typewriter from "./Typewriter";



export default function Hero() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      "
    >
      <Container>
        <div
          className="
          grid
          lg:grid-cols-2
          gap-16
          items-center
          "
        >
          {/* Left Side */}
          <div>
           <p
            className="text-[var(--accent)] text-xl font-bold mb-6
            "
            >
            Hi, I'm
            </p>

            <h1
              className="
              text-5xl
              md:text-7xl
              font-bold
              leading-tight
              "
            >
              Shees Mohammad
              <br />
              Hossain Saud.
            </h1>

            <Typewriter />

            <p
              className="
              mt-8
              max-w-xl

              text-lg

              text-[var(--muted)]
              "
            >
              Computer Science student and
              remote web developer passionate
              about AI integrations,
              cybersecurity, and building
              scalable full-stack applications
              that solve real-world problems.
            </p>

            {/* Skill Badges */}
            <div
              className="
              mt-8
              flex
              flex-wrap
              gap-3
              "
            >
              {[
                "Remote Developer",
                "MERN Stack",
                "AI Integrations",
                "Cybersecurity",
                "web development",
                "machine learning",
              ].map((item) => (
                <span
                  key={item}
                  className="
                  px-4
                  py-2

                  rounded-full

                  border
                  border-[var(--border)]

                  text-sm

                  text-[var(--muted)]

                  transition-all
                  duration-300

                  hover:border-[var(--accent)]
                  hover:text-[var(--accent)]
                  "
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div
              className="
              flex
              gap-4
              mt-10
              "
            >
              <Button href="#projects">
                Check My Work
              </Button>

              <Button href="#contact">
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right Side */}
          <div
            className="
            relative
            flex
            justify-center
            "
          >
            {/* Glow */}
            <div
              className="
              absolute
              inset-0

              bg-[var(--accent)]

              opacity-10

              blur-3xl
              "
            />

            {/* Decorative Frame */}
            <div
              className="
              absolute

              h-[520px]
              w-[420px]

              rounded-2xl

              border
              border-[var(--accent)]

              translate-x-4
              translate-y-4
              "
            />

            {/* Image */}
            <Image
              src="/images/profile.jpeg"
              alt="Sid"
              width={420}
              height={520}
              priority
              className="
              relative

              rounded-2xl

              border
              border-[var(--border)]

              object-cover

              grayscale
              opacity-90

              transition-all
              duration-500

              hover:grayscale-0
              hover:opacity-100
              hover:scale-[1.02]
              "
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
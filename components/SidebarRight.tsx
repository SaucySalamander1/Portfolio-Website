import { email } from "@/lib/constants";

export default function SidebarRight() {
  return (
    <div
      className="
      fixed
      right-10
      bottom-0

      hidden
      lg:flex

      flex-col
      items-center
      gap-8
      "
    >
      <a
        href={`mailto:${email}`}
        className="
        text-[#00ab7b]

        [writing-mode:vertical-rl]

        hover:text-[#64ffda]

        transition
        "
      >
        {email}
      </a>

      <div
        className="
        h-28
        w-px
        bg-[#8892b0]
        "
      />
    </div>
  );
}
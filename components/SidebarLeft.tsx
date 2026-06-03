import { socialLinks } from "@/lib/constants";

export default function SidebarLeft() {
  return (
    <div
      className="
      fixed
      left-10
      bottom-0
      hidden
      lg:flex
      flex-col
      items-center
      gap-6
      "
    >
      {socialLinks.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className="
            text-[#8892b0]
            hover:text-[#64ffda]
            hover:-translate-y-1
            transition-all
            duration-300
            "
          >
            <Icon size={22} />
          </a>
        );
      })}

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
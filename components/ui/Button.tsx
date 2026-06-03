import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
};

export default function Button({
  href,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className="
      inline-flex
      items-center
      justify-center

      rounded-md

      border
      border-[#64ffda]

      px-6
      py-3

      text-[#64ffda]

      transition-all
      duration-300

      hover:-translate-y-1
      hover:bg-[#64ffda]/10
      "
    >
      {children}
    </Link>
  );
}
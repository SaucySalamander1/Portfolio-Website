type Props = {
  number: string;
  title: string;
};

export default function SectionHeading({
  number,
  title,
}: Props) {
  return (
    <div
      className="
      mb-14
      flex
      items-center
      gap-4
      "
    >
      <span
        className="
        font-mono
        text-[#64ffda]
        "
      >
        {number}.
      </span>

      <h2
        className="
        text-3xl
        font-bold
        "
      >
        {title}
      </h2>

      <div
        className="
        h-px
        flex-1
        bg-zinc-800
        "
      />
    </div>
  );
}
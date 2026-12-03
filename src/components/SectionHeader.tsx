import { LucideIcon } from "lucide-react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  align?: "left" | "center";
};

const SectionHeader = ({
  eyebrow,
  title,
  description,
  icon: Icon,
  align = "center",
}: SectionHeaderProps) => {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div
        className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#8d5b2d] ${
          isCentered ? "justify-center" : ""
        }`}
      >
        {Icon ? <Icon className="h-3.5 w-3.5 text-[#9e6c3c]" aria-hidden="true" /> : null}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#2a261e] sm:text-4xl lg:text-5xl [text-wrap:balance]">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-[#4d4739] sm:text-lg">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;

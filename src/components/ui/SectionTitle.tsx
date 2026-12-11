
import Reveal from "@/components/ui/Reveal";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
  compact?: boolean;
  titleClassName?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "dark",
  compact = false,
  titleClassName = "",
}: SectionTitleProps) {
  const isCenter = align === "center";
  const isLight = theme === "light";

  const sectionSpacing = compact ? "mb-0" : "mb-10 md:mb-14";
  const eyebrowSpacing = compact ? "mb-1.5" : "mb-3";
  const descriptionSpacing = compact ? "mt-2.5" : "mt-3.5";

  return (
    <Reveal variant="heading">
      <div
        className={`${sectionSpacing} ${
          isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
        }`}
      >
        <div
          className={`${eyebrowSpacing} inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] ${
            isLight ? "text-[#0284c7]" : "text-[#70bfff]"
          } ${isCenter ? "justify-center" : ""}`}
        >
          <span
            className={`h-0.5 w-5 rounded-full ${
              isLight ? "bg-[#0284c7]" : "bg-[#70bfff]"
            }`}
          />
          {eyebrow}
          {isCenter && (
            <span
              className={`h-0.5 w-5 rounded-full ${
                isLight ? "bg-[#0284c7]" : "bg-[#70bfff]"
              }`}
            />
          )}
        </div>

        <h2
          className={`text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[40px] ${
            isLight ? "text-[#071d33]" : "text-white"
          } ${titleClassName}`}
        >
          {title}
        </h2>

        {description && (
          <p
            className={`${descriptionSpacing} text-base leading-relaxed ${
              isLight ? "text-[#52677c]" : "text-[#cbd5e1]"
            } ${isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
          >
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

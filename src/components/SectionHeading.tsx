import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Variante para fundos escuros (azul noite). */
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}

/** Cabeçalho padronizado de seção, com eyebrow, título e descrição. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
            dark ? "text-ciano" : "text-secondary"
          )}
        >
          <span
            className={cn(
              "h-px w-6",
              dark ? "bg-ciano" : "bg-secondary"
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl font-bold leading-tight sm:text-4xl",
          dark ? "text-white" : "text-grafite"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/75" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

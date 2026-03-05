import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PortfolioSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

const PortfolioSection = ({
  eyebrow,
  title,
  description,
  children,
  className,
  contentClassName,
}: PortfolioSectionProps) => {
  return (
    <section className={cn("section-frame", className)}>
      <header>
        <p className="section-eyebrow">{eyebrow}</p>
        <h2 className="section-heading">{title}</h2>
        <p className="section-copy">{description}</p>
      </header>

      <div className={cn("mt-8", contentClassName)}>{children}</div>
    </section>
  );
};

export default PortfolioSection;

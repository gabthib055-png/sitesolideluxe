import type { ReactNode } from "react";
import { Text } from "../components";
import type { SectionAlignment } from "../types";
import { classNames } from "../utils/classNames";

export type SectionShellProps = {
  id: string;
  eyebrow?: string;
  title: string;
  align?: SectionAlignment;
  children: ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  align = "left",
  children,
  className,
}: SectionShellProps) {
  return (
    <section id={id} className={classNames("section", `section-${align}`, className)}>
      <div className="section-inner">
        {eyebrow && (
          <Text as="span" tone="muted" className="section-eyebrow">
            {eyebrow}
          </Text>
        )}
        <Text as="h2" className="section-title">
          {title}
        </Text>
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { classNames } from "../../utils/classNames";

export type TextTone = "primary" | "muted" | "accent";

export type TextProps = {
  as?: keyof JSX.IntrinsicElements;
  tone?: TextTone;
  className?: string;
  children: ReactNode;
};

export function Text({
  as = "p",
  tone = "primary",
  className,
  children,
}: TextProps) {
  const Component = as;
  return (
    <Component className={classNames("text", `text-${tone}`, className)}>
      {children}
    </Component>
  );
}

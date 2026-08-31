import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/* Scroll-reveal wrapper. The animation is pure CSS (`animation-timeline: view()`)
   and purely additive — content is fully visible by default, so it can never
   get stuck hidden if animations don't run. */
export function Reveal({ children, className }: Props) {
  return <div className={className ? `reveal ${className}` : "reveal"}>{children}</div>;
}

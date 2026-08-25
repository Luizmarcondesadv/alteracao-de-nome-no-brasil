import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      className={`${styles.button} ${styles[variant]} ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}

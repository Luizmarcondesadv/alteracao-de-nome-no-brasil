"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

interface LinkRastreavelProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  eventName: string;
}

export function LinkRastreavel({
  children,
  eventName,
  ...props
}: LinkRastreavelProps) {
  function registrarEvento() {
    window.gtag?.("event", eventName, {
      link_url: props.href,
    });
  }

  return (
    <a {...props} onClick={registrarEvento}>
      {children}
    </a>
  );
}

import type { ReactNode } from "react";

import { CabecalhoArtigos } from "@/components/artigos/CabecalhoArtigos";

interface ArtigosLayoutProps {
  children: ReactNode;
}

export default function ArtigosLayout({ children }: ArtigosLayoutProps) {
  return (
    <>
      <CabecalhoArtigos />
      {children}
    </>
  );
}

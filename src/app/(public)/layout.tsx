import type { ReactNode } from "react";

import { MenuFlutuante } from "@/components/layout/MenuFlutuante";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppFixo } from "@/components/layout/WhatsAppFixo";

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <MenuFlutuante />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppFixo />
    </>
  );
}

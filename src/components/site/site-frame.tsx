"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

const SiteMotion = dynamic(
  () => import("@/components/site/site-motion").then((module) => module.SiteMotion),
  { ssr: false },
);

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  return (
    <>
      {!isAdmin ? <SiteMotion /> : null}
      {!isAdmin ? <Header /> : null}
      <main id="main-content">{children}</main>
      {!isAdmin ? <Footer /> : null}
    </>
  );
}

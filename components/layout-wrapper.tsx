"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Add any routes where you want to hide Navbar & Footer
  const hiddenRoutes = ["/dashboard","/login","/register"];
  
  const shouldHide = hiddenRoutes.some((route) =>
    pathname?.startsWith(route)
  );

  return (
    <>
      {!shouldHide && <Navbar />}
      {children}
      {!shouldHide && <Footer />}
    </>
  );
}
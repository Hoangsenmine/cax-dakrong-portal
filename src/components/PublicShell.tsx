"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Toaster } from "sonner";
import type { SiteSettings } from "@/lib/db";
import { Header } from "./Header";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { SearchModal } from "./SearchModal";

export function PublicShell({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings: SiteSettings;
}) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  if (isAdmin) {
    return (
      <>
        {children}
        <Toaster position="top-right" richColors />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        settings={settings}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <Navbar
        settings={settings}
        mobileOpen={mobileMenuOpen}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">{children}</main>

      <Footer settings={settings} />
      <FloatingActions settings={settings} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Toaster position="top-right" richColors />
    </div>
  );
}

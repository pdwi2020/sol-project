// app/(app)/layout.tsx
"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import MobileNav from "@/components/dashboard/MobileNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen">
      <Sidebar pathname={pathname} />
      <main className="flex-1 lg:ml-24 flex flex-col overflow-y-auto pb-16">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}

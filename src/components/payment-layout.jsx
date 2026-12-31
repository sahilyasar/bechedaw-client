import { Suspense } from "react";
import { MobileNavbar, Navbar } from "@/components/navbar";

export default function PaymentLayout({ children }) {
  return (
    <>
      <div className="screen size-1440 h-[103px]! relative z-20 hidden w-[1440px] overflow-visible! lg:block">
        <Navbar active="listings" />
      </div>
      <div className="relative z-20 lg:hidden"><MobileNavbar /></div>
      <main className="mx-auto max-w-5xl px-4 py-8 text-[#102d25] sm:px-8 sm:py-12">
        <Suspense fallback={<p role="status">Loading…</p>}>{children}</Suspense>
      </main>
    </>
  );
}

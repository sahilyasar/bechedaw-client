import { MobileNavbar, Navbar } from "@/components/navbar";
import ShoppingAssistant from "@/components/shopping-assistant";

export default function Assistant() {
  return (
    <>
      <div className="screen size-1440 h-[103px]! relative z-20 hidden w-[1440px] overflow-visible! lg:block">
        <Navbar active="assistant" />
      </div>
      <div className="relative z-20 lg:hidden">
        <MobileNavbar />
      </div>
      <main className="mx-auto max-w-[1440px] px-4 pt-5 pb-10 text-[#102d25] sm:px-8 lg:px-[4.45%] lg:pt-10">
        <h1 className="text-[26px] font-bold tracking-tight sm:text-[32px]">Bechedaw Assistant</h1>
        <p className="mt-1 text-sm text-[#52675c] sm:text-base">
          Find pre-owned goods or ask how buying and selling works.
        </p>
        <ShoppingAssistant />
      </main>
    </>
  );
}

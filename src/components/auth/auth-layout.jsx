import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandPanel } from "../brand";

export function AuthLayout({ title, description, children }) {
  return (
    <main className="grid min-h-dvh bg-[#f6f8f4] text-[#182923] lg:grid-cols-[44%_56%]">
      <BrandPanel />
      <section className="flex items-center justify-center px-5 py-8 sm:px-10 lg:px-14">
        <div className="w-full max-w-[550px]">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#14533f] hover:underline">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <h1
            className="mt-5 text-[29px] leading-tight font-bold text-[#102d25] sm:text-4xl"
            style={{ fontFamily: "Manrope Variable" }}
          >
            {title}
          </h1>
          <p className="mt-2 mb-5 text-[#52675c]">{description}</p>
          {children}
        </div>
      </section>
    </main>
  );
}

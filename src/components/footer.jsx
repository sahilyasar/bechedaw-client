import Link from "next/link";
import { Mail } from "lucide-react";
import { Brand } from "./brand";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

function FooterLinks({ title, links }) {
  return (
    <nav aria-label={title} className="flex flex-col items-start gap-3">
      <h2 className="mb-1 text-base font-bold text-white">{title}</h2>
      {links.map(([label, href]) => (
        <Link key={href} href={href}>{label}</Link>
      ))}
    </nav>
  );
}

function SocialLinks() {
  return (
    <div className="flex gap-3">
      <a href="https://x.com/" aria-label="X">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 2H22l-7.1 8.2L23.3 22h-6.6l-5.2-7.2L5.2 22H2l8-9.2L1.9 2h6.8l4.7 6.4L18.9 2Zm-1.1 18h1.8L7.7 3.9H5.8L17.8 20Z" />
        </svg>
      </a>
      <a href="https://www.facebook.com/" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 22v-9h3l.5-3.5H14V7c0-1 .4-1.7 1.8-1.7H18V2.2L15 2c-3 0-5 1.8-5 5v2.5H7V13h3v9Z" />
        </svg>
      </a>
      <a href="https://www.instagram.com/" aria-label="Instagram">
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".5" />
        </svg>
      </a>
    </div>
  );
}

export function Footer({ mobile = false }) {
  return (
    <footer className="site-footer absolute inset-x-0 bottom-0 bg-[#102d25] text-sm text-[#ddefc5]">
      <div className={mobile ? "grid grid-cols-2 gap-7" : "grid grid-cols-[2fr_1fr_1fr_2fr] gap-12"}>
        <div className={mobile ? "col-span-2" : ""}>
          <div className="relative -mt-1 h-9"><Brand light /></div>
          <p className="mt-3 max-w-72 leading-6">Buy thoughtfully. Sell confidently. Give good things a second life.</p>
          <a href="mailto:support@bechedaw.com" className="mt-4 inline-flex items-center gap-2">
            <Mail size={16} /> support@bechedaw.com
          </a>
        </div>
        <FooterLinks title="Explore" links={[["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"]]} />
        <FooterLinks title="Support" links={[["About Us", "/about"], ["Contact", "/contact"], ["Terms of service", "/terms"]]} />
        <div className={mobile ? "col-span-2" : ""}>
          <h2 className="text-base font-bold text-white">Stay in the loop</h2>
          <p className="my-4">Get updates on great finds and marketplace news.</p>
          <div className="flex items-center rounded-xl bg-white p-1">
            <Input type="email" aria-label="Newsletter email" placeholder="Your email" className="border-0 text-[#102d25] shadow-none" />
            <Button type="button" className="h-10 rounded-lg bg-[#14533f] px-5 text-white hover:bg-[#14533f]">Subscribe</Button>
          </div>
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-5 text-[13px]">
        © 2026 Bechedaw.com
        <SocialLinks />
      </div>
    </footer>
  );
}

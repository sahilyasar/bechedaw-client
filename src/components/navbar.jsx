"use client";

import Link from "next/link";
import { ArrowRight, Heart, Menu, Search, Sparkles } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { AccountMenu } from "./account-menu";
import { Brand } from "./brand";
import { InputGroup, InputGroupInput } from "./ui/input-group";
import { Button } from "./ui/button";

const links = [
  { title: "Home", href: "/", key: "home" },
  { title: "Browse Listings", href: "/listings", key: "listings" },
  { title: "Categories", href: "/categories", key: "categories" },
  { title: "About Us", href: "/about", key: "about" },
  { title: "Contact", href: "/contact", key: "contact" },
  { title: "AI Assistant", href: "/assistant", key: "assistant" },
];

function ListingSearch() {
  return (
    <form action="/listings" role="search" className="min-w-0 flex-1">
      <InputGroup className="h-11 rounded-full border-[#dfe7de] bg-[#f6f8f4] pl-1 pr-1 shadow-none">
        <InputGroupInput
          type="search"
          name="search"
          aria-label="Search listings"
          placeholder="Search listings…"
          className="text-sm placeholder:text-[#66786d]"
        />
        <Button
          type="submit"
          aria-label="Search"
          className="size-9 shrink-0 rounded-full bg-[#14533f] text-white hover:bg-[#102d25]"
        >
          <Search className="size-[18px]" />
        </Button>
      </InputGroup>
    </form>
  );
}

function Logo() {
  return (
    <div className="relative h-[35px] w-[166px] shrink-0">
      <Brand />
    </div>
  );
}

export function Navbar({ active = "home" }) {
  const { data } = authClient.useSession({ query: { disableCookieCache: true } });
  return (
    <header className="site-header h-[103px] border-b border-[#dfe7de] bg-white text-[#14533f]">
      <div className="flex h-[26px] items-center justify-center gap-2 bg-[#e8f1e8] text-xs">
        Good things deserve a second life.
        <Link href="/about" className="flex items-center gap-1 font-bold">
          Our story <ArrowRight size={13} />
        </Link>
      </div>
      <div className="flex h-[76px] items-center gap-12 px-16">
        <Logo />
        <nav aria-label="Main" className="flex h-full items-center gap-6 whitespace-nowrap text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={active === link.key ? "page" : undefined}
              className="flex h-full items-center gap-1.5 border-b-2 border-transparent pt-0.5 text-[#52675c] hover:text-[#14533f] aria-[current=page]:border-[#14533f] aria-[current=page]:font-bold aria-[current=page]:text-[#14533f]"
            >
              {link.key === "assistant" && <Sparkles size={16} className="text-[#14533f]" />}
              {link.title}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center gap-4">
          <ListingSearch />
          {data ? (
            <>
              {data.user.role !== "admin" && (
                <Link
                  href="/dashboard/user/wishlist"
                  aria-label="Wishlist"
                  title="Wishlist"
                  className="grid size-11 place-items-center rounded-full border border-[#dfe7de] hover:bg-[#e8f1e8]"
                >
                  <Heart size={20} />
                </Link>
              )}
              <div className="h-10 border-l border-[#dfe7de] pl-4">
                <AccountMenu />
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="px-2 text-sm font-semibold">
                Login
              </Link>
              <Link href="/register" className="rounded-full bg-[#14533f] px-5 py-3 text-sm font-semibold text-white">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function MobileNavbar({ menuOpen = false }) {
  const { data } = authClient.useSession();
  return (
    <header className="site-header h-[116px] border-b border-[#dfe7de] bg-white px-4 pt-3 text-[#14533f]">
      <div className="mb-2 flex h-10 items-center justify-between">
        <Logo />
        <div className="flex h-9 items-center gap-2">
          {data && <AccountMenu mobile />}
          <Link
            href={menuOpen ? "/" : "/menu"}
            aria-label={menuOpen ? "Home" : "Website menu"}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8f1e8]"
          >
            <Menu size={19} />
          </Link>
        </div>
      </div>
      <ListingSearch />
    </header>
  );
}

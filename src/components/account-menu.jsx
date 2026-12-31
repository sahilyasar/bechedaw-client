"use client";

import Link from "next/link";
import { ChevronDown, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { dashboardFor } from "@/lib/dashboard";
import { useLogout } from "./session-controls";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

function UserPhoto({ user, size }) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <Avatar size={size}>
      <AvatarImage src={user.image || undefined} alt="" referrerPolicy="no-referrer" />
      <AvatarFallback className="bg-[#e8f1e8] text-[#14533f] font-bold">{initials}</AvatarFallback>
    </Avatar>
  );
}

export function AccountMenu({ mobile = false, dashboard = false, websiteLink = false }) {
  const { data } = authClient.useSession({ query: { disableCookieCache: true } });
  const { logout, error } = useLogout();
  if (!data) return null;

  const user = data.user;
  const home = dashboardFor(user);
  const admin = user.role === "admin";
  const seller = home === "/dashboard/seller";
  const role = admin ? "Admin" : user.role === "seller" ? "Seller" : "Buyer";
  const links = [["Dashboard", home]];
  if (admin) {
    links.push(["Manage Orders", "/dashboard/admin/orders"], ["Manage Users", "/dashboard/admin/users"]);
  } else {
    if (seller) links.push(["My Listings", "/dashboard/seller/listings"]);
    links.push(
      ["My Orders", seller ? "/dashboard/seller/purchases" : "/dashboard/user/orders"],
      ["Wishlist", "/dashboard/user/wishlist"],
      ["Profile Settings", seller ? "/dashboard/seller/profile" : "/dashboard/user/profile"],
    );
  }

  if (websiteLink) links.push(["Website menu", "/menu"]);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={"Account menu for " + user.name}
          className={
            "flex items-center h-full gap-2 rounded-full text-sm font-semibold cursor-pointer focus-visible:outline-2 outline-[#14533f] " +
            (dashboard ? "text-[#182923]" : "text-[#14533f] hover:bg-[#f6f8f4]")
          }
        >
          <UserPhoto user={user} size={mobile ? "sm" : dashboard ? "lg" : "default"} />
          <span className={mobile ? "max-w-[77px] truncate" : "max-w-[144px] truncate"}>
            {dashboard ? user.name : user.name.trim().split(/\s+/)[0]}
          </span>
          <ChevronDown size={15} className="shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={10}
          className="w-[280px] max-w-[94vw] rounded-xl bg-white p-3 text-[#182923] ring-1 ring-[#dfe7de] shadow-lg"
        >
          <div className="flex items-center gap-3 p-2">
            <UserPhoto user={user} size="lg" />
            <div className="min-w-0">
              <p className="font-bold text-[17px] leading-6 wrap-anywhere">{user.name}</p>
              <span className="inline-block mt-1 bg-[#e8f1e8] text-[#14533f] text-xs font-semibold rounded-md px-2 py-1">
                {role}
              </span>
            </div>
          </div>
          <DropdownMenuSeparator className="bg-[#dfe7de] my-2" />
          {links.map(([title, href]) => (
            <DropdownMenuItem
              key={title}
              render={<Link href={href} />}
              className="h-10 px-2 cursor-pointer font-medium focus:bg-[#e8f1e8]"
            >
              {title}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator className="bg-[#dfe7de] my-2" />
          <DropdownMenuItem
            onClick={logout}
            className="h-10 px-2 cursor-pointer text-[#b73839] focus:bg-red-50 focus:text-[#b73839]"
          >
            <LogOut />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {error && <span role="alert">Logout failed. Please try again.</span>}
    </>
  );
}

import Link from "next/link";
import { Brand } from "@/components/brand";
import { Screen, Box, Text, Action, Field } from "@/components/market";
import { InputGroup } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";

const menus = {
  BUYER: [
    { title: "Overview", href: "/dashboard/user" },
    { title: "My Orders", href: "/dashboard/user/orders" },
    { title: "Wishlist", href: "/dashboard/user/wishlist" },
    { title: "My Reviews", href: "/dashboard/user/reviews" },
    { title: "Become a Seller", href: "/become-a-seller" },
    { title: "Profile Settings", href: "/dashboard/user/profile" },
  ],
  SELLER: [
    { title: "Overview", href: "/dashboard/seller" },
    { title: "My Listings", href: "/dashboard/seller/listings" },
    { title: "Create Listing", href: "/dashboard/seller/listings/create" },
    { title: "My Sales", href: "/dashboard/seller/sales" },
    { title: "My Purchases", href: "/dashboard/seller/purchases" },
    { title: "Profile Settings", href: "/dashboard/seller/profile" },
  ],
  ADMIN: [
    { title: "Overview", href: "/dashboard/admin" },
    { title: "Manage Users", href: "/dashboard/admin/users" },
    { title: "Manage Sellers", href: "/dashboard/admin/sellers" },
    { title: "Manage Listings", href: "/dashboard/admin/listings" },
    { title: "Manage Categories", href: "/dashboard/admin/categories" },
    { title: "Manage Orders", href: "/dashboard/admin/orders" },
    { title: "Transactions", href: "/dashboard/admin/transactions" },
    { title: "Manage Reviews", href: "/dashboard/admin/reviews" },
  ],
};
function DashboardSidebar({ role, active, height }) {
  const items = menus[role];
  const bottom = 142 + items.length * 56;
  return (
    <Box as={Separator} width={248} height={height} background="#102d25">
      <Brand x={20} y={20} light />
      <Text x={20} y={67} size={11} line={16} weight={700} color="#ddefc5">
        {role} WORKSPACE
      </Text>
      <Box as={Separator} x={20} y={95} width={208} height={1} background="#14533f" />
      <SidebarMenu className="workspace-links">
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <Link href={item.href} aria-current={active === item.title ? "page" : undefined}>
              {item.title}
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <Action x={20} y={bottom} width={208} height={44} background="#dfe7de" color="#14533f" href={items[0].href + "/menu"}>
        ← Back to website
      </Action>
      <Text x={20} y={bottom + 56} size={14} line={20} weight={500} color="#ddefc5" href="/">
        Logout
      </Text>
    </Box>
  );
}

const accounts = {
  BUYER: { name: "Sawda Yasar", initials: "SY", offset: 10.5, width: 145 },
  SELLER: { name: "Tanvir Hasan", initials: "TH", offset: 9.5, width: 149 },
  ADMIN: { name: "Admin", initials: "A", offset: 14, width: 106 },
};
function DashboardHeader({ role, title }) {
  const account = accounts[role];
  return (
    <Box x={248} width={1192} height={76} background="#ffffff">
      <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
        {title}
      </Text>
      <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
        Notifications
      </Text>
      <Box x={793} y={17} width={account.width} height={42} href={menus[role][0].href + "/menu"}>
        <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
          <AvatarFallback className="bg-transparent">
            <Text x={account.offset} y={9} size={14} line={20} weight={700} color="#14533f">
              {account.initials}
            </Text>
          </AvatarFallback>
        </Box>
        <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
          {account.name + "  ▾"}
        </Text>
      </Box>
    </Box>
  );
}

export function DashboardFilters({ placeholder, filters, y = 86 }) {
  return (
    <Box y={y} width={1120} height={48}>
      <Box as={InputGroup} y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
        <Field x={13} y={13} width={510} height={20} label="Search" placeholder={placeholder} size={14} color="#66786d" />
      </Box>
      {filters.map((label, index) => (
        <Action key={label} x={550 + index * 197} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
          {label}
        </Action>
      ))}
    </Box>
  );
}

const roleTitles = { BUYER: "Buyer", SELLER: "Seller", ADMIN: "Admin" };
export function DashboardScreen({ role, active, height = 1050, children }) {
  return (
    <Screen width={1440} height={height} background="#f6f8f4">
      <DashboardSidebar role={role} active={active} height={height} />
      <DashboardHeader role={role} title={roleTitles[role] + "  /  " + active} />
      <Box x={284} y={104} width={1120} height={height - 104}>
        {children}
      </Box>
    </Screen>
  );
}

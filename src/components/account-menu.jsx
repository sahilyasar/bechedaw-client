import { Logout, AccountName } from "@/components/session-controls";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action, Photo } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export function MenuBackdrop({ browseHref }) {
  return (
    <Box x={64} y={144} width={1312} height={460}>
      <Box width={1312} height={460} background="#102d25" radius={16} clip>
        <Box width={642} height={460}>
          <Text x={42} y={114} size={54} line={63} weight={800} heading color="#ffffff">
            {"A second life for\ngreat things."}
          </Text>
          <Text x={42} y={258} size={18} line={26} color="#ddefc5">
            Discover quality pre-owned goods near you.
          </Text>
          <Action x={42} y={302} width={180} height={44} background="#dfe7de" color="#14533f" href={browseHref}>
            Explore Listings
          </Action>
        </Box>
        <Box x={642} width={670} height={460} clip>
          <Photo src="/community.png" alt="Community lifestyle photo" />
        </Box>
      </Box>
    </Box>
  );
}

const accounts = {
  Buyer: {
    name: "Sawda Yasar",
    width: 54,
    links: [
      { title: "Dashboard", href: "/dashboard/user" },
      { title: "My Orders", href: "/dashboard/user/orders" },
      { title: "Profile Settings", href: "/dashboard/user/profile" },
      { title: "Logout", href: "/" },
    ],
  },
  Seller: {
    name: "Tanvir Hasan",
    width: 53,
    links: [
      { title: "Dashboard", href: "/dashboard/seller" },
      { title: "My Listings", href: "/dashboard/seller/listings" },
      { title: "My Orders", href: "/dashboard/seller/purchases" },
      { title: "Profile Settings", href: "/dashboard/seller/profile" },
      { title: "Logout", href: "/" },
    ],
  },
  Admin: {
    name: "Admin",
    width: 58,
    links: [
      { title: "Dashboard", href: "/dashboard/admin" },
      { title: "Manage Orders", href: "/dashboard/admin/orders" },
      { title: "Manage Users", href: "/dashboard/admin/users" },
      { title: "Logout", href: "/" },
    ],
  },
};
export function AccountMenu({ role }) {
  const account = accounts[role];
  return (
    <Box
      as={Card}
      x={1096}
      y={102}
      width={280}
      height={109 + account.links.length * 50}
      background="#ffffff"
      radius={12}
      border="#dfe7de"
    >
      <Text x={17} y={17} size={17} line={25} weight={700} color="#182923">
        <AccountName />
      </Text>
      <Badge
        className="status absolute"
        style={{ left: 17, top: 52, width: account.width, background: "#e8f1e8", color: "#14533f" }}
      >
        {role}
      </Badge>
      <Box as={Separator} x={17} y={91} width={248} height={1} background="#dfe7de" />
      {account.links.map((link, i) =>
        link.title === "Logout" ? (
          <Logout
            key={link.title}
            style={{
              top: 102 + i * 50,
              left: 17,
              width: 248,
              height: 40,
              paddingLeft: 8,
              color: "#b73839",
              fontSize: 14,
              fontWeight: 500,
            }}
          />
        ) : (
          <Box
            key={link.title}
            x={17}
            y={102 + i * 50}
            width={248}
            height={40}
            background={i === 0 ? "#e8f1e8" : undefined}
            radius={6}
            href={link.href}
          >
            <Text x={8} y={10} size={14} line={20} weight={500} color={link.title === "Logout" ? "#b73839" : "#182923"}>
              {link.title}
            </Text>
          </Box>
        ),
      )}
    </Box>
  );
}

"use client";
import { authClient } from "@/lib/auth-client";
import { dashboardFor } from "@/lib/dashboard";
import { Logout } from "@/components/session-controls";
import { Box, Text } from "./market";
function MenuLink({ href, y, children, plain = false }) {
  return (
    <Box y={y} width={358} height={46} background="#ffffff" radius={8} border={plain ? undefined : "#dfe7de"} href={href}>
      <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
        {children}
      </Text>
    </Box>
  );
}
function AccountLinks({ user }) {
  if (!user)
    return (
      <>
        <MenuLink y={377} href="/login" plain>
          Login
        </MenuLink>
        <MenuLink y={441} href="/register" plain>
          Register
        </MenuLink>
      </>
    );
  const admin = user.role === "admin";
  const seller = dashboardFor(user) === "/dashboard/seller";
  const orders = seller ? "/dashboard/seller/purchases" : "/dashboard/user/orders";
  return (
    <>
      <MenuLink y={377} href={dashboardFor(user)}>
        Dashboard
      </MenuLink>
      <MenuLink y={441} href={admin ? "/dashboard/admin/orders" : orders}>
        {admin ? "Manage Orders" : "My Orders"}
      </MenuLink>
      <MenuLink y={505} href={seller ? "/dashboard/seller/profile" : "/dashboard/user/profile"}>
        Profile Settings
      </MenuLink>
      <Logout
        style={{
          top: 569,
          left: 0,
          width: 358,
          height: 46,
          background: "white",
          color: "#182923",
          borderRadius: 8,
          paddingLeft: 13,
          fontSize: 15,
          fontWeight: 500,
        }}
      />
    </>
  );
}
export function MobileMenu() {
  const { data } = authClient.useSession();
  return (
    <Box x={16} y={138} width={358} height={615}>
      <Text size={27} line={39} weight={700} color="#102d25">
        Menu
      </Text>
      <MenuLink y={57} href="/">
        Home
      </MenuLink>
      <MenuLink y={121} href="/listings">
        Browse Listings
      </MenuLink>
      <MenuLink y={185} href="/categories">
        Categories
      </MenuLink>
      <MenuLink y={249} href="/about">
        About Us
      </MenuLink>
      <MenuLink y={313} href="/contact">
        Contact
      </MenuLink>
      <AccountLinks user={data?.user} />
    </Box>
  );
}

"use client";
import { authClient } from "@/lib/auth-client";
import { dashboardFor } from "@/lib/dashboard";
import { Logout } from "@/components/session-controls";
import { MobileNavbar } from "@/components/navbar";
import { Screen, Box, Text } from "@/components/market";

export default function Page() {
  const { data } = authClient.useSession();
  return (
    <Screen width={390} height={781} background="#f6f8f4">
      <MobileNavbar compact menuOpen />
      <Box x={16} y={138} width={358} height={615}>
        <Text size={27} line={39} weight={700} color="#102d25">
          Menu
        </Text>
        <Box y={57} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de" href="/">
          <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
            Home
          </Text>
        </Box>
        <Box y={121} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de" href="/listings">
          <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
            Browse Listings
          </Text>
        </Box>
        <Box href="/categories" y={185} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
          <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
            Categories
          </Text>
        </Box>
        <Box href="/about" y={249} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
          <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
            About Us
          </Text>
        </Box>
        <Box href="/contact" y={313} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
          <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
            Contact
          </Text>
        </Box>
        {data ? (
          <>
            <Box
              y={377}
              width={358}
              height={46}
              background="#ffffff"
              radius={8}
              border="#dfe7de"
              href={dashboardFor(data.user)}
            >
              <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
                Dashboard
              </Text>
            </Box>
            <Box
              y={441}
              width={358}
              height={46}
              background="#ffffff"
              radius={8}
              border="#dfe7de"
              href={
                data.user.role === "admin"
                  ? "/dashboard/admin/orders"
                  : data.user.sellerStatus === "approved"
                    ? "/dashboard/seller/purchases"
                    : "/dashboard/user/orders"
              }
            >
              <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
                {data.user.role === "admin" ? "Manage Orders" : "My Orders"}
              </Text>
            </Box>
            <Box
              href={data.user.sellerStatus === "approved" ? "/dashboard/seller/profile" : "/dashboard/user/profile"}
              y={505}
              width={358}
              height={46}
              background="#ffffff"
              radius={8}
              border="#dfe7de"
            >
              <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
                Profile Settings
              </Text>
            </Box>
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
        ) : (
          <>
            <Box y={377} width={358} height={46} background="white" radius={8} href="/login">
              <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
                Login
              </Text>
            </Box>
            <Box y={441} width={358} height={46} background="white" radius={8} href="/register">
              <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
                Register
              </Text>
            </Box>
          </>
        )}
      </Box>
    </Screen>
  );
}

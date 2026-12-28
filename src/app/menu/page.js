import { Screen, Box, Text } from "@/components/market";
import { MobileNavigation6 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={390} height={781} background="#f6f8f4">
        <MobileNavigation6 />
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
          <Box y={185} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
            <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
              Categories
            </Text>
          </Box>
          <Box y={249} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
            <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
              About Us
            </Text>
          </Box>
          <Box y={313} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
            <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
              Contact
            </Text>
          </Box>
          <Box
            y={377}
            width={358}
            height={46}
            background="#ffffff"
            radius={8}
            border="#dfe7de"
            href="/dashboard/user/orders"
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
            href="/dashboard/user/orders"
          >
            <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
              My Orders
            </Text>
          </Box>
          <Box y={505} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
            <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
              Profile Settings
            </Text>
          </Box>
          <Box y={569} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de" href="/">
            <Text x={13} y={12} size={15} line={22} weight={500} color="#182923">
              Logout
            </Text>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

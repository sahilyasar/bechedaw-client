import { Screen, Box, Text, Action, Photo } from "@/components/market";
import { Navbar11 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Navbar11 />
        <Box x={64} y={144} width={1312} height={460}>
          <Box width={1312} height={460} background="#102d25" radius={16} clip>
            <Box width={642} height={460}>
              <Text x={42} y={114} size={54} line={63} weight={800} heading color="#ffffff">
                {"A second life for\ngreat things."}
              </Text>
              <Text x={42} y={258} size={18} line={26} color="#ddefc5">
                Discover quality pre-owned goods near you.
              </Text>
              <Action x={42} y={302} width={180} height={44} background="#dfe7de" color="#14533f" href="/listings">
                Explore Listings
              </Action>
            </Box>
            <Box x={642} width={670} height={460} clip>
              <Photo src="/community.png" alt="Community lifestyle photo" />
            </Box>
          </Box>
        </Box>
        <Box x={1096} y={102} width={280} height={359} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={17} y={17} size={17} line={25} weight={700} color="#182923">
            Tanvir Hasan
          </Text>
          <Box x={17} y={52} width={53} height={29} background="#e8f1e8" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
              Seller
            </Text>
          </Box>
          <Box x={17} y={91} width={248} height={1} background="#dfe7de"></Box>
          <Box x={17} y={102} width={248} height={40} background="#e8f1e8" radius={6} href="/dashboard/seller">
            <Text x={8} y={10} size={14} line={20} weight={500} color="#182923">
              Dashboard
            </Text>
          </Box>
          <Box x={17} y={152} width={248} height={40} radius={6} href="/dashboard/seller/listings">
            <Text x={8} y={10} size={14} line={20} weight={500} color="#182923">
              My Listings
            </Text>
          </Box>
          <Box x={17} y={202} width={248} height={40} radius={6} href="/dashboard/seller/purchases">
            <Text x={8} y={10} size={14} line={20} weight={500} color="#182923">
              My Orders
            </Text>
          </Box>
          <Box x={17} y={252} width={248} height={40} radius={6} href="/dashboard/seller/profile">
            <Text x={8} y={10} size={14} line={20} weight={500} color="#182923">
              Profile Settings
            </Text>
          </Box>
          <Box x={17} y={302} width={248} height={40} radius={6} href="/">
            <Text x={8} y={10} size={14} line={20} weight={500} color="#b73839">
              Logout
            </Text>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

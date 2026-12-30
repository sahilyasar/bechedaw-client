import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Screen, Box, Text, Action } from "@/components/market";
import { PhoneCard, LaptopCard, BicycleCard, Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="Wishlist" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Buyer  /  Wishlist"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={145} height={42} href="/dashboard/user/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={10.5} y={9} size={14} line={20} weight={700} color="#14533f">
                  SY
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Sawda Yasar  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={593}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Wishlist
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Your saved listings, ready when you are.
            </Text>
          </Box>
          <Box y={86} width={1120} height={443}>
            <PhoneCard />
            <LaptopCard x={330} />
            <BicycleCard x={660} />
          </Box>
          <Action y={549} width={230} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Explore more listings
          </Action>
        </Box>
      </Screen>
    </>
  );
}

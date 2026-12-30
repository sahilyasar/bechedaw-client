import { DashboardTable } from "@/components/dashboard-table";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Screen, Box, Text } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="My Reviews" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Buyer  /  My Reviews"}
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
        <Box x={284} y={104} width={1120} height={349}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Reviews
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Reviews you have submitted for delivered orders.
            </Text>
          </Box>
          <Box as={Card} y={86} width={1120} height={263} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Your reviews
              </Text>
            </Box>
            <DashboardTable
              title="Your reviews"
              top={64}
              columns={["Listing", "Seller", "Rating", "Review", "Date"]}
              widths={[205, 180, 155, 320, 220]}
              rows={[
                ["Accent chair", "Nabila S.", "★★★★★", "Exactly as described.", "24 Dec 2026"],
                ["Wireless headphones", "Rafi Ahmed", "★★★★☆", "Good condition, smooth delivery.", "18 Dec 2026"],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}

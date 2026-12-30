import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="Overview" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Seller  /  Overview"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={149} height={42} href="/dashboard/seller/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={9.5} y={9} size={14} line={20} weight={700} color="#14533f">
                  TH
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Tanvir Hasan  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={393}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Application status · Pending
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Your account may browse and buy, but listing tools are locked.
            </Text>
          </Box>
          <Box as={Card} y={86} width={1120} height={307} background="#ffffff" radius={12} border="#dfe7de">
            <Badge
              className="status absolute"
              style={{ left: 29, top: 29, width: 67, background: "#fff0c9", color: "#9b6107" }}
            >
              Pending
            </Badge>
            <Text x={29} y={76} size={32} line={37} weight={700} heading color="#102d25">
              Your seller account is under review
            </Text>
            <Text x={29} y={131} size={16} line={23} color="#66786d">
              An administrator must approve your seller application before you can create listings or manage sales.
            </Text>
            <Action x={29} y={172} width={198} height={44} background="#14533f" color="#ffffff" href="/listings">
              Browse Listings
            </Action>
            <Action x={29} y={234} width={198} height={44} background="#dfe7de" color="#14533f" href="/">
              Back to website
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

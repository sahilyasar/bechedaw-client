import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="Become a Seller" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Buyer  /  Become a Seller"}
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
        <Box x={284} y={104} width={1120} height={452}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Become a seller · Pending
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Your seller application is being reviewed.
            </Text>
          </Box>
          <Box as={Card} y={86} width={1120} height={366} background="#ffffff" radius={12} border="#dfe7de">
            <Badge
              className="status absolute"
              style={{ left: 29, top: 29, width: 67, background: "#fff0c9", color: "#9b6107" }}
            >
              Pending
            </Badge>
            <Text x={29} y={76} size={30} line={35} weight={700} heading color="#102d25">
              {"You're one step closer to selling."}
            </Text>
            <Text x={29} y={129} size={16} line={23} color="#66786d">
              {
                "Your application has been submitted. The admin will review your verification details. Until approval, you can continue to browse and buy\nproducts."
              }
            </Text>
            <Box as={Separator} x={29} y={193} width={1064} height={1} background="#dfe7de"></Box>
            <Text x={29} y={212} size={17} line={25} weight={500} color="#182923">
              {"Business name  ·  Sawda's Preloved Finds"}
            </Text>
            <Text x={29} y={255} size={14} line={20} color="#66786d">
              {"Requested on  ·  26 Dec 2026"}
            </Text>
            <Action x={29} y={293} width={190} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user">
              Back to dashboard
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

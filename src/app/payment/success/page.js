import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action } from "@/components/market";
import { Navbar3 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={900} background="#f6f8f4">
        <Navbar3 />
        <Box as={Card} x={390} y={200} width={660} height={362} background="#ffffff" radius={12} border="#dfe7de">
          <Badge
            className="status absolute"
            style={{ left: 248.5, top: 41, width: 163, background: "#e8f1e8", color: "#14533f" }}
          >
            {"✓  PAYMENT CONFIRMED"}
          </Badge>
          <Text x={226} y={90} size={32} line={37} weight={700} heading color="#102d25">
            {"You're all set!"}
          </Text>
          <Text x={76.16} y={147} size={16} line={23} color="#66786d">
            {"Your payment of ৳ 38,500 has been verified. Your order #BD-1048 is\nconfirmed."}
          </Text>
          <Action
            x={40}
            y={213}
            width={580}
            height={44}
            background="#14533f"
            color="#ffffff"
            href="/dashboard/user/orders/1048"
          >
            View my order
          </Action>
          <Action x={40} y={277} width={580} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Continue browsing
          </Action>
        </Box>
      </Screen>
    </>
  );
}

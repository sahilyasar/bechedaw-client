import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Screen, Box, Text, Action, Photo } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="My Orders" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Buyer  /  My Orders"}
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
        <Box x={284} y={104} width={1120} height={438}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Order details · Delivered
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Delivery confirmed. Your order is eligible for a review.
            </Text>
          </Box>
          <Box y={86} width={1120} height={352}>
            <Box as={Card} width={662} height={352} background="#ffffff" radius={12} border="#dfe7de">
              <Badge
                className="status absolute"
                style={{ left: 25, top: 25, width: 75, background: "#e8f1e8", color: "#14533f" }}
              >
                Delivered
              </Badge>
              <Box x={25} y={70} width={614} height={114}>
                <Box width={152} height={114} radius={8} clip>
                  <Box y={-19.48} width={456} height={305.92} clip>
                    <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                  </Box>
                </Box>
                <Box x={168} y={5.5} width={430} height={103}>
                  <Text size={22} line={32} weight={700} color="#182923">
                    iPhone 13 · 128GB
                  </Text>
                  <Text y={40} size={14} line={20} color="#66786d">
                    Sold by Tanvir Hasan · Dhaka
                  </Text>
                  <Text y={68} size={24} line={35} weight={700} color="#14533f">
                    ৳ 38,500
                  </Text>
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 25, top: 200, width: 45, background: "#e8f1e8", color: "#14533f" }}
              >
                Paid
              </Badge>
              <Text x={25} y={245} size={15} line={22} color="#66786d">
                Order #BD-1048 · Payment verified
              </Text>
              <Action x={25} y={283} width={614} height={44} background="#dfe7de" color="#14533f">
                Download receipt
              </Action>
            </Box>
            <Box as={Card} x={680} y={28} width={440} height={296} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={21} line={30} weight={700} color="#182923">
                Order timeline
              </Text>
              <Text x={25} y={71} size={16} line={23} weight={700} color="#14533f">
                ✓ Order placed
              </Text>
              <Text x={25} y={110} size={16} line={23} weight={700} color="#14533f">
                ✓ Payment confirmed
              </Text>
              <Text x={25} y={149} size={16} line={23} weight={700} color="#14533f">
                ✓ Shipped
              </Text>
              <Text x={25} y={188} size={16} line={23} weight={700} color="#14533f">
                ✓ Delivered
              </Text>
              <Action
                x={25}
                y={227}
                width={392}
                height={44}
                background="#14533f"
                color="#ffffff"
                href="/dashboard/user/reviews/new"
              >
                Leave a Review
              </Action>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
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
        <Box x={284} y={104} width={1120} height={592}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Order details · #BD-1048
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Track the delivery of your iPhone 13 and view payment details.
            </Text>
          </Box>
          <Box y={86} width={1120} height={506}>
            <Box as={Card} width={662} height={506} background="#ffffff" radius={12} border="#dfe7de">
              <Badge
                className="status absolute"
                style={{ left: 25, top: 25, width: 68, background: "#e5eefa", color: "#315e9a" }}
              >
                Shipped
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
              <Box as={Separator} x={25} y={200} width={614} height={1} background="#dfe7de"></Box>
              <Text x={25} y={217} size={18} line={26} weight={700} color="#182923">
                Shipping address
              </Text>
              <Text x={25} y={259} size={15} line={22} color="#66786d">
                Ayesha Rahman · House 25, Road 4, Dhaka 1209
              </Text>
              <Box as={Separator} x={25} y={297} width={614} height={1} background="#dfe7de"></Box>
              <Text x={25} y={314} size={18} line={26} weight={700} color="#182923">
                Payment
              </Text>
              <Badge
                className="status absolute"
                style={{ left: 25, top: 356, width: 45, background: "#e8f1e8", color: "#14533f" }}
              >
                Paid
              </Badge>
              <Text x={25} y={401} size={14} line={20} color="#66786d">
                Transaction: TXN-BD-1048
              </Text>
              <Action x={25} y={437} width={614} height={44} background="#dfe7de" color="#14533f">
                Download receipt
              </Action>
            </Box>
            <Box as={Card} x={680} width={440} height={491} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={21} line={30} weight={700} color="#182923">
                Order timeline
              </Text>
              <Text x={25} y={73} size={16} line={23} weight={700} color="#14533f">
                ✓ Order placed
              </Text>
              <Text x={25} y={114} size={13} line={19} color="#66786d">
                22 Dec 2026
              </Text>
              <Text x={25} y={151} size={16} line={23} weight={700} color="#14533f">
                ✓ Payment confirmed
              </Text>
              <Text x={25} y={192} size={13} line={19} color="#66786d">
                22 Dec 2026
              </Text>
              <Text x={25} y={229} size={16} line={23} weight={700} color="#14533f">
                ✓ Shipped
              </Text>
              <Text x={25} y={270} size={13} line={19} color="#66786d">
                23 Dec 2026
              </Text>
              <Text x={25} y={307} size={16} line={23} weight={700} color="#14533f">
                ○ Delivered
              </Text>
              <Text x={25} y={348} size={13} line={19} color="#66786d">
                Awaiting your confirmation
              </Text>
              <Action
                x={25}
                y={385}
                width={392}
                height={44}
                background="#14533f"
                color="#ffffff"
                href="/dashboard/user/orders/delivered"
              >
                Mark as Delivered
              </Action>
              <Text x={25} y={447} size={13} line={19} color="#66786d">
                Confirm only when the item has arrived.
              </Text>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

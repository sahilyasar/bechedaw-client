import { OrderProduct, OrderTimeline } from "@/components/order-details";
import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="My Orders">
      <Heading
        variant="dashboard"
        title="Order details · #BD-1048"
        description="Track the delivery of your iPhone 13 and view payment details."
      />
      <Box y={86} width={1120} height={506}>
        <Box as={Card} width={662} height={506} background="#ffffff" radius={12} border="#dfe7de">
          <Badge
            className="status absolute"
            style={{ left: 25, top: 25, width: 68, background: "#e5eefa", color: "#315e9a" }}
          >
            Shipped
          </Badge>
          <OrderProduct title="iPhone 13 · 128GB" seller="Sold by Tanvir Hasan · Dhaka" price="৳ 38,500" />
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
        <OrderTimeline dates={["22 Dec 2026", "22 Dec 2026", "23 Dec 2026", "Awaiting your confirmation"]} />
      </Box>
    </DashboardScreen>
  );
}

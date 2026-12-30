import { OrderProduct, OrderTimeline } from "@/components/order-details";
import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="My Orders">
      <Heading
        variant="dashboard"
        title="Order details · Delivered"
        description="Delivery confirmed. Your order is eligible for a review."
      />
      <Box y={86} width={1120} height={352}>
        <Box as={Card} width={662} height={352} background="#ffffff" radius={12} border="#dfe7de">
          <Badge
            className="status absolute"
            style={{ left: 25, top: 25, width: 75, background: "#e8f1e8", color: "#14533f" }}
          >
            Delivered
          </Badge>
          <OrderProduct title="iPhone 13 · 128GB" seller="Sold by Tanvir Hasan · Dhaka" price="৳ 38,500" />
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
        <OrderTimeline delivered />
      </Box>
    </DashboardScreen>
  );
}

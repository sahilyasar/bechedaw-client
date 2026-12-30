import { DashboardScreen } from "@/components/dashboard-layout";
import { MetricRow, DashboardCharts } from "@/components/dashboard-summary";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Box, Text } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="Overview" height={1141}>
      <Heading
        variant="dashboard"
        title="Overview"
        description="Welcome back, Ayesha. Here's what's happening with your account."
      />
      <MetricRow
        y={86}
        metrics={[
          { title: "Total orders", value: "4", caption: "2 completed" },
          { title: "Total spent", value: "৳ 50,200", caption: "Verified payments" },
          { title: "Wishlist", value: "3", caption: "Saved listings" },
        ]}
      />
      <DashboardCharts
        y={236}
        title="Purchases over time"
        heights={[33.75, 67.5, 33.75, 101.25, 67.5, 135]}
        breakdown={"Order status"}
        items={[
          { label: "Delivered", value: "2", valueX: 359.92, barWidth: 191 },
          { label: "Shipped", value: "1", valueX: 362.9, barWidth: 95.5 },
          { label: "Pending", value: "1", valueX: 362.9, barWidth: 95.5 },
        ]}
      />
      <DashboardTable
        title="Recent orders"
        y={544}
        link="/dashboard/user/orders"
        linkLabel="View all orders"
        columns={["Order ID", "Listing", "Amount", "Payment", "Order status", "Action"]}
        widths={[145, 236, 165, 140, 164, 230]}
        rows={[
          [
            "#BD-1048",
            "iPhone 13",
            "৳ 38,500",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Shipped", tone: "blue", width: 68 },
            { action: "View order" },
          ],
          [
            "#BD-1031",
            "Accent chair",
            "৳ 7,500",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Delivered", tone: "green", width: 75 },
            { action: "View order" },
          ],
          [
            "#BD-1019",
            "Wireless headphones",
            "৳ 4,200",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Delivered", tone: "green", width: 75 },
            { action: "View order" },
          ],
        ]}
      />
      <Box as={Card} y={910} width={1120} height={87} background="#ffffff" radius={12} border="#dfe7de">
        <Text x={17} y={17} size={17} line={25} weight={700} color="#182923">
          Recent review
        </Text>
        <Text x={17} y={50} size={14} line={20} weight={500} color="#14533f">
          {"★★★★★   Accent lounge chair · “Exactly as described.”"}
        </Text>
      </Box>
    </DashboardScreen>
  );
}

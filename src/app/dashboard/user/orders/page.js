import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { MobileDashboard } from "@/components/mobile-dashboard";
import { Card } from "@/components/ui/card";
import { Box, Text, Action } from "@/components/market";

export default function Page() {
  return (
    <>
      <DashboardScreen role="BUYER" active="My Orders">
        <Heading
          variant="dashboard"
          title="My Orders"
          description="Track your purchases, payments, delivery status and reviews."
        />
        <DashboardFilters placeholder="Search order ID or product" filters={["All orders ▾", "Payment status ▾"]} />
        <DashboardTable
          title="Your orders"
          y={154}
          columns={["Order ID", "Listing", "Amount", "Payment", "Order status", "Action"]}
          widths={[145, 236, 165, 140, 164, 230]}
          rows={[
            [
              "#BD-1048",
              "iPhone 13",
              "৳ 38,500",
              { status: "Paid", tone: "green", width: 45 },
              { status: "Shipped", tone: "blue", width: 68 },
              { action: "View order", href: "/dashboard/user/orders/1048" },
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
            [
              "#BD-1008",
              "City bicycle",
              "৳ 12,500",
              { status: "Unpaid", tone: "yellow", width: 61 },
              { status: "Pending", tone: "yellow", width: 67 },
              { action: "View order" },
            ],
          ]}
        />
        <Box as={Card} y={573} width={1120} height={152} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={19} y={19} size={18} line={26} weight={700} color="#102d25">
            Need help with an order?
          </Text>
          <Text x={19} y={57} size={14} line={20} color="#66786d">
            Open the order details to see shipping progress or contact support.
          </Text>
          <Action x={19} y={89} width={180} height={44} background="#dfe7de" color="#14533f" href="/contact">
            Contact support
          </Action>
        </Box>
      </DashboardScreen>
      <MobileDashboard
        role="Buyer"
        title="My orders"
        roleWidth={54}
        metrics={[
          { title: "Total orders", value: "4" },
          { title: "Total spent", value: "৳ 50,200" },
        ]}
        items={[
          { title: "#BD-1048 · iPhone 13", description: "৳ 38,500 · Paid", status: "Shipped", width: 68, pending: false },
          {
            title: "#BD-1031 · Accent chair",
            description: "৳ 7,500 · Paid",
            status: "Delivered",
            width: 75,
            pending: false,
          },
        ]}
      />
    </>
  );
}

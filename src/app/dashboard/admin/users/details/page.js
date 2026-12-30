import { DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Users">
      <Heading
        variant="dashboard"
        title="User details · Ayesha Rahman"
        description="Inspect user information, order history and account status."
      />
      <Box as={Card} y={86} width={1120} height={225} background="#ffffff" radius={12} border="#dfe7de">
        <Text x={25} y={25} size={26} line={38} weight={700} color="#182923">
          Ayesha Rahman
        </Text>
        <Text x={25} y={77} size={15} line={22} color="#66786d">
          {"ayesha@example.com  •  Joined 12 Dec 2026"}
        </Text>
        <Badge
          className="status absolute"
          style={{ left: 25, top: 113, width: 58, background: "#e8f1e8", color: "#14533f" }}
        >
          Active
        </Badge>
        <Box x={25} y={156} width={1072} height={44}>
          <Action width={180} height={44} background="#14533f" color="#ffffff" href="/dashboard/admin/sellers">
            Promote to Seller
          </Action>
          <Action x={192} width={138} height={44} background="#b73839" color="#ffffff" href="/dashboard/admin/users">
            Ban user
          </Action>
        </Box>
      </Box>
      <DashboardTable
        title="Orders placed"
        y={331}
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
    </DashboardScreen>
  );
}

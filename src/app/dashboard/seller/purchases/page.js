import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="My Purchases">
      <Heading variant="dashboard" title="My Purchases" description="Manage products you purchased as a buyer." />
      <DashboardFilters placeholder="Search order ID or item" filters={["All statuses ▾"]} />
      <DashboardTable
        title="My purchase orders"
        y={154}
        columns={["Order ID", "Listing", "Amount", "Payment", "Order status", "Action"]}
        widths={[145, 236, 165, 140, 164, 230]}
        rows={[
          [
            "#BD-1039",
            "Accent chair",
            "৳ 7,500",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Delivered", tone: "green", width: 75 },
            { action: "View order", href: "/dashboard/user/orders/1048" },
          ],
          [
            "#BD-1020",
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

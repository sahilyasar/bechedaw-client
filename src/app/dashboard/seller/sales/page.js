import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="My Sales">
      <Heading variant="dashboard" title="My Sales" description="Manage incoming orders and delivery progress." />
      <DashboardFilters placeholder="Search order ID or buyer" filters={["All order statuses ▾", "Payment status ▾"]} />
      <DashboardTable
        title="Received sales"
        y={154}
        columns={["Order ID", "Buyer", "Listing", "Amount", "Payment", "Status", "Action"]}
        widths={[126, 170, 174, 145, 125, 160, 180]}
        rows={[
          [
            "#BD-1048",
            "Ayesha Rahman",
            "iPhone 13",
            "৳ 38,500",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Shipped", tone: "blue", width: 68 },
            { action: "View sale", href: "/dashboard/seller/sales/1046" },
          ],
          [
            "#BD-1046",
            "Rafi Ahmed",
            "MacBook Air",
            "৳ 56,000",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Confirmed", tone: "blue", width: 82 },
            { action: "Mark shipped", href: "/dashboard/seller/sales/1046" },
          ],
          [
            "#BD-1029",
            "Maliha S.",
            "Camera",
            "৳ 29,000",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Delivered", tone: "green", width: 75 },
            { action: "View sale" },
          ],
        ]}
      />
    </DashboardScreen>
  );
}

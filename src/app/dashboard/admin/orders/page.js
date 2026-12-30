import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Orders">
      <Heading
        variant="dashboard"
        title="Manage Orders"
        description="Monitor all purchases, shipping progress and refund requests."
      />
      <DashboardFilters placeholder="Search order ID or user" filters={["Status ▾", "Payment status ▾", "Date range ▾"]} />
      <DashboardTable
        title="All marketplace orders"
        y={154}
        columns={["Order ID", "Buyer", "Seller", "Amount", "Payment", "Status", "Action"]}
        widths={[135, 160, 160, 146, 130, 160, 189]}
        rows={[
          [
            "#BD-1048",
            "Ayesha R.",
            "Tanvir H.",
            "৳ 38,500",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Shipped", tone: "blue", width: 68 },
            { action: "View", href: "/dashboard/admin/orders/details" },
          ],
          [
            "#BD-1046",
            "Rafi A.",
            "Tanvir H.",
            "৳ 56,000",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Confirmed", tone: "blue", width: 82 },
            { action: "View" },
          ],
          [
            "#BD-1031",
            "Ayesha R.",
            "Nabila S.",
            "৳ 7,500",
            { status: "Paid", tone: "green", width: 45 },
            { status: "Delivered", tone: "green", width: 75 },
            { action: "View" },
          ],
          [
            "#BD-1018",
            "Maliha S.",
            "Rafi A.",
            "৳ 4,200",
            { status: "Refunded", tone: "red", width: 76 },
            { status: "Refunded", tone: "red", width: 76 },
            { action: "View" },
          ],
        ]}
      />
    </DashboardScreen>
  );
}

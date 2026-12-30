import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { MetricRow } from "@/components/dashboard-summary";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Transactions">
      <Heading variant="dashboard" title="Transactions" description="Monitor payment activity and verified revenue." />
      <MetricRow
        y={86}
        metrics={[
          { title: "Total revenue", value: "৳ 4.8L", caption: "All successful payments" },
          { title: "Paid transactions", value: "284", caption: "Verified" },
          { title: "Refunded amount", value: "৳ 12,300", caption: "Sample data" },
        ]}
      />
      <DashboardFilters y={236} placeholder="Search transaction ID" filters={["Payment status ▾", "Method ▾"]} />
      <DashboardTable
        title="Payment transactions"
        y={304}
        columns={["Transaction ID", "Order", "Buyer", "Seller", "Amount", "Method", "Status"]}
        widths={[170, 145, 145, 145, 155, 130, 190]}
        rows={[
          [
            "TXN-1048",
            "#BD-1048",
            "Ayesha R.",
            "Tanvir H.",
            "৳ 38,500",
            "Stripe",
            { status: "Paid", tone: "green", width: 45 },
          ],
          [
            "TXN-1046",
            "#BD-1046",
            "Rafi A.",
            "Tanvir H.",
            "৳ 56,000",
            "Stripe",
            { status: "Paid", tone: "green", width: 45 },
          ],
          [
            "TXN-1018",
            "#BD-1018",
            "Maliha S.",
            "Rafi A.",
            "৳ 4,200",
            "Stripe",
            { status: "Refunded", tone: "red", width: 76 },
          ],
        ]}
      />
    </DashboardScreen>
  );
}

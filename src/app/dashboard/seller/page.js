import { DashboardScreen } from "@/components/dashboard-layout";
import { MetricRow, DashboardCharts } from "@/components/dashboard-summary";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="Overview">
      <Heading variant="dashboard" title="Overview" description="Welcome back, Tanvir. Here's your store's activity." />
      <MetricRow
        y={86}
        metrics={[
          { title: "Total listings", value: "12", caption: "8 active · 3 pending · 1 sold" },
          { title: "Orders received", value: "8", caption: "3 awaiting shipment" },
          { title: "Sales revenue", value: "৳ 92,400", caption: "Paid transactions" },
          { title: "Pending shipments", value: "3", caption: "Ready to dispatch" },
        ]}
      />
      <DashboardCharts
        y={236}
        title="Monthly sales revenue"
        heights={[30, 66, 54, 90, 75, 135]}
        breakdown={"Listing status"}
        items={[
          { label: "Active", value: "8", valueX: 359.14, barWidth: 255.94 },
          { label: "Pending", value: "3", valueX: 359.56, barWidth: 95.5 },
          { label: "Sold", value: "1", valueX: 362.9, barWidth: 30.56 },
        ]}
      />
      <DashboardTable
        title="Recent sales"
        y={544}
        link="/dashboard/seller/sales"
        linkLabel="View all sales"
        columns={["Order ID", "Buyer", "Listing", "Amount", "Status", "Action"]}
        widths={[138, 222, 220, 160, 160, 180]}
        rows={[
          [
            "#BD-1048",
            "Ayesha Rahman",
            "iPhone 13",
            "৳ 38,500",
            { status: "Shipped", tone: "blue", width: 68 },
            { action: "View sale", href: "/dashboard/seller/sales/1046" },
          ],
          [
            "#BD-1046",
            "Rafi Ahmed",
            "MacBook Air",
            "৳ 56,000",
            { status: "Confirmed", tone: "blue", width: 82 },
            { action: "View sale" },
          ],
          [
            "#BD-1029",
            "Maliha S.",
            "Camera",
            "৳ 29,000",
            { status: "Delivered", tone: "green", width: 75 },
            { action: "View sale" },
          ],
        ]}
      />
    </DashboardScreen>
  );
}

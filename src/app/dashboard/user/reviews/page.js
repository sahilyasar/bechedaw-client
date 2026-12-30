import { DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="My Reviews">
      <Heading variant="dashboard" title="My Reviews" description="Reviews you have submitted for delivered orders." />
      <DashboardTable
        title="Your reviews"
        y={86}
        columns={["Listing", "Seller", "Rating", "Review", "Date"]}
        widths={[205, 180, 155, 320, 220]}
        rows={[
          ["Accent chair", "Nabila S.", "★★★★★", "Exactly as described.", "24 Dec 2026"],
          ["Wireless headphones", "Rafi Ahmed", "★★★★☆", "Good condition, smooth delivery.", "18 Dec 2026"],
        ]}
      />
    </DashboardScreen>
  );
}

import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Listings">
      <Heading
        variant="dashboard"
        title="Manage Listings"
        description="Moderate listings and control what appears in the marketplace."
      />
      <DashboardFilters placeholder="Search title, seller or category" filters={["All statuses ▾", "Sort by newest ▾"]} />
      <DashboardTable
        title="Marketplace listings"
        y={154}
        columns={["Listing", "Seller", "Price", "Status", "Featured", "Action"]}
        widths={[248, 210, 154, 145, 125, 198]}
        rows={[
          [
            "iPhone 13 · 128GB",
            "Tanvir Hasan",
            "৳ 38,500",
            { status: "Sold", tone: "green", width: 46 },
            "Yes",
            { action: "View" },
          ],
          [
            "MacBook Air M1",
            "Tanvir Hasan",
            "৳ 56,000",
            { status: "Approved", tone: "green", width: 77 },
            "Yes",
            { action: "Unfeature" },
          ],
          [
            "Mirrorless camera",
            "Tanvir Hasan",
            "৳ 29,000",
            { status: "Pending", tone: "yellow", width: 67 },
            "No",
            { action: "Review", href: "/dashboard/admin/listings/review" },
          ],
          [
            "Wireless headphones",
            "Rafi Ahmed",
            "৳ 4,200",
            { status: "Rejected", tone: "red", width: 72 },
            "No",
            { action: "View" },
          ],
          [
            "Accent lounge chair",
            "Nabila S.",
            "৳ 7,500",
            { status: "Approved", tone: "green", width: 77 },
            "Yes",
            { action: "Unfeature" },
          ],
        ]}
      />
    </DashboardScreen>
  );
}

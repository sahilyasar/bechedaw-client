import { DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { MobileDashboard } from "@/components/mobile-dashboard";
import { Box, Action, Field } from "@/components/market";
import { InputGroup } from "@/components/ui/input-group";

export default function Page() {
  return (
    <>
      <DashboardScreen role="SELLER" active="My Listings">
        <Heading
          variant="dashboard"
          title="My Listings"
          description="Create, edit and monitor the status of your products."
        />
        <Box y={86} width={1120} height={48}>
          <Box as={InputGroup} y={1} width={600} height={46} background="#ffffff" radius={8} border="#dfe7de">
            <Field
              x={13}
              y={13}
              width={570}
              height={20}
              label="Search"
              placeholder="Search your listings"
              size={14}
              color="#66786d"
            />
          </Box>
          <Action x={616} y={2} width={220} height={44} background="#dfe7de" color="#14533f">
            All statuses ▾
          </Action>
          <Action
            x={852}
            y={2}
            width={250}
            height={44}
            background="#14533f"
            color="#ffffff"
            href="/dashboard/seller/listings/create"
          >
            + Create listing
          </Action>
        </Box>
        <DashboardTable
          title="Your listings"
          y={154}
          columns={["Listing", "Price", "Status", "Views", "Created", "Action"]}
          widths={[280, 150, 168, 120, 140, 222]}
          rows={[
            [
              "iPhone 13 · 128GB",
              "৳ 38,500",
              { status: "Sold", tone: "green", width: 46 },
              "245",
              "22 Dec",
              { action: "View · Edit", href: "/dashboard/seller/listings/edit" },
            ],
            [
              "MacBook Air M1",
              "৳ 56,000",
              { status: "Approved", tone: "green", width: 77 },
              "180",
              "21 Dec",
              { action: "Edit · Delete", href: "/dashboard/seller/listings/edit" },
            ],
            [
              "Mirrorless camera",
              "৳ 29,000",
              { status: "Pending", tone: "yellow", width: 67 },
              "0",
              "26 Dec",
              { action: "Edit · Delete" },
            ],
            [
              "Wireless headphones",
              "৳ 4,200",
              { status: "Rejected", tone: "red", width: 72 },
              "0",
              "25 Dec",
              { action: "Edit · Delete" },
            ],
            [
              "City commuter bicycle",
              "৳ 12,500",
              { status: "Approved", tone: "green", width: 77 },
              "96",
              "24 Dec",
              { action: "Edit · Delete" },
            ],
          ]}
        />
      </DashboardScreen>
      <MobileDashboard
        role="Seller"
        title="My listings"
        roleWidth={53}
        metrics={[
          { title: "Total listings", value: "12" },
          { title: "Sales revenue", value: "৳ 92,400" },
        ]}
        items={[
          { title: "MacBook Air M1", description: "৳ 56,000 · 180 views", status: "Approved", width: 77, pending: false },
          { title: "Mirrorless camera", description: "৳ 29,000 · 0 views", status: "Pending", width: 67, pending: true },
        ]}
      />
    </>
  );
}

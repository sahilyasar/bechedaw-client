import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { MobileDashboard } from "@/components/mobile-dashboard";

export default function Page() {
  return (
    <>
      <DashboardScreen role="ADMIN" active="Manage Sellers">
        <Heading
          variant="dashboard"
          title="Manage Sellers"
          description="Review verification requests and manage approved sellers."
        />
        <DashboardFilters placeholder="Search seller or business" filters={["Seller status ▾"]} />
        <DashboardTable
          title="Seller accounts"
          y={154}
          columns={["Seller", "Business", "Sales", "Seller status", "Joined", "Action"]}
          widths={[182, 254, 85, 155, 125, 279]}
          rows={[
            [
              "Tanvir Hasan",
              "Tanvir's Secondhand",
              "8",
              { status: "Approved", tone: "green", width: 77 },
              "12 Dec",
              { action: "View · Suspend" },
            ],
            [
              "Ayesha Rahman",
              "Ayesha's Preloved Finds",
              "0",
              { status: "Pending", tone: "yellow", width: 67 },
              "26 Dec",
              { action: "Review", href: "/dashboard/admin/sellers/review" },
            ],
            [
              "Nabila S.",
              "Nabila Home Finds",
              "4",
              { status: "Approved", tone: "green", width: 77 },
              "15 Dec",
              { action: "View" },
            ],
            [
              "Sami H.",
              "Sami Gadget Shop",
              "0",
              { status: "Rejected", tone: "red", width: 72 },
              "19 Dec",
              { action: "View" },
            ],
          ]}
        />
      </DashboardScreen>
      <MobileDashboard
        role="Admin"
        title="Manage sellers"
        roleWidth={58}
        metrics={[
          { title: "Total sellers", value: "182" },
          { title: "Pending applications", value: "24" },
        ]}
        items={[
          {
            title: "Ayesha's Preloved Finds",
            description: "Submitted 26 Dec 2026",
            status: "Pending",
            width: 67,
            pending: true,
          },
          { title: "Tanvir's Secondhand", description: "8 sales", status: "Approved", width: 77, pending: false },
        ]}
      />
    </>
  );
}

import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Users">
      <Heading variant="dashboard" title="Manage Users" description="Search, inspect, ban/unban or promote user accounts." />
      <DashboardFilters placeholder="Search by name or email" filters={["Account status ▾"]} />
      <DashboardTable
        title="Registered users"
        y={154}
        columns={["Name", "Email", "Orders", "Account", "Joined", "Action"]}
        widths={[188, 294, 110, 145, 140, 203]}
        rows={[
          [
            "Ayesha Rahman",
            "ayesha@example.com",
            "4",
            { status: "Active", tone: "green", width: 58 },
            "12 Dec",
            { action: "View · Ban", href: "/dashboard/admin/users/details" },
          ],
          [
            "Rafi Ahmed",
            "rafi@example.com",
            "2",
            { status: "Active", tone: "green", width: 58 },
            "16 Dec",
            { action: "View · Promote", href: "/dashboard/admin/users/details" },
          ],
          [
            "Maliha S.",
            "maliha@example.com",
            "1",
            { status: "Active", tone: "green", width: 58 },
            "17 Dec",
            { action: "View · Ban" },
          ],
          [
            "Sami H.",
            "sami@example.com",
            "0",
            { status: "Banned", tone: "red", width: 64 },
            "19 Dec",
            { action: "View · Unban", href: "/dashboard/admin/users/details" },
          ],
        ]}
      />
    </DashboardScreen>
  );
}

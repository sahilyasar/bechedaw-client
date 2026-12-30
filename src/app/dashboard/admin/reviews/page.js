import { DashboardFilters, DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Reviews">
      <Heading
        variant="dashboard"
        title="Manage Reviews"
        description="Review buyer feedback and remove inappropriate reviews."
      />
      <DashboardFilters placeholder="Search product, reviewer or seller" filters={["Rating ▾"]} />
      <DashboardTable
        title="Buyer reviews"
        y={154}
        columns={["Reviewer", "Listing", "Seller", "Rating", "Review", "Action"]}
        widths={[155, 195, 148, 120, 274, 188]}
        rows={[
          ["Ayesha R.", "Accent chair", "Nabila S.", "★★★★★", "Exactly as described.", { action: "View" }],
          ["Rafi A.", "MacBook Air", "Tanvir H.", "★★★★☆", "Good value.", { action: "View" }],
          ["Maliha S.", "Headphones", "Rafi A.", "★☆☆☆☆", "Condition issue.", { action: "View · Remove" }],
        ]}
      />
    </DashboardScreen>
  );
}

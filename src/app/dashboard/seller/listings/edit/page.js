import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { ListingForm } from "@/components/listing-form";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="My Listings" height={1120}>
      <Heading
        variant="dashboard"
        title="Edit listing"
        description="Update the listing while keeping historical order records intact."
      />
      <ListingForm editing />
    </DashboardScreen>
  );
}

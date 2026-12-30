import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { ListingForm } from "@/components/listing-form";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="Create Listing" height={1120}>
      <Heading
        variant="dashboard"
        title="Create listing"
        description="Add the details and photos of your pre-owned product."
      />
      <ListingForm />
    </DashboardScreen>
  );
}

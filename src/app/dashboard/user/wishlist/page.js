import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { ListingRow } from "@/components/listing-card";
import { Action } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="Wishlist">
      <Heading variant="dashboard" title="Wishlist" description="Your saved listings, ready when you are." />
      <ListingRow y={86} spacing={330} items={["phone", "laptop", "bicycle"]} />
      <Action y={549} width={230} height={44} background="#dfe7de" color="#14533f" href="/listings">
        Explore more listings
      </Action>
    </DashboardScreen>
  );
}

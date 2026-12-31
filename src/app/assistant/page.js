import { MarketplaceLayout } from "@/components/marketplace-layout";
import { Heading } from "@/components/headings";
import { SearchForm } from "@/components/listings/search-form";
import { Feed } from "@/components/listing-card";
export default function Assistant() {
  return (
    <MarketplaceLayout active="assistant" height={1050}>
      <Heading
        variant="page"
        title="Shopping assistant"
        description="Chat is unavailable. Search the marketplace or browse the latest listings."
      />
      <SearchForm top={112} placeholder="Search pre-owned goods" />
      <Feed y={240} path="/listings/latest?limit=4" />
    </MarketplaceLayout>
  );
}

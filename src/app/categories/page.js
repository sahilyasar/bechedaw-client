import { MarketplaceLayout } from "@/components/marketplace-layout";
import { Heading } from "@/components/headings";
import { SectionHeading } from "@/components/section-heading";
import { CategoryRow, Feed } from "@/components/listing-card";
export default function Categories() {
  return (
    <MarketplaceLayout active="categories" height={1372} footerY={1054}>
      <Heading variant="page" title="Explore categories" description="Shop by the things you need." />
      <CategoryRow all y={94} />
      <SectionHeading
        y={327}
        title="Popular listings"
        description="Explore frequently viewed listings."
        href="/listings"
        action="See all electronics"
      />
      <Feed y={419} path="/listings?sort=popular&limit=4" />
    </MarketplaceLayout>
  );
}

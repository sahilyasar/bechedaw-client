import { MarketplaceLayout } from "@/components/marketplace-layout";
import { Heading } from "@/components/headings";
import { TermCard } from "@/components/term-card";
export default function Terms() {
  return (
    <MarketplaceLayout active="about" height={1056} footerY={738}>
      <Heading variant="page" title="Marketplace terms" description="A draft information page for this UI/UX prototype." />
      <TermCard y={94} title="Buying">
        Review listing information and condition before placing an order.
      </TermCard>
      <TermCard y={214} title="Selling">
        Sellers must be approved before creating listings, and new listings require moderation.
      </TermCard>
      <TermCard y={334} title="Payments">
        Use the marketplace checkout and verify your payment status.
      </TermCard>
      <TermCard y={454} title="Reviews">
        Provide honest feedback after an order is delivered.
      </TermCard>
    </MarketplaceLayout>
  );
}

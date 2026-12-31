import { MarketplaceLayout } from "@/components/marketplace-layout";
import { Heading } from "@/components/headings";
import { ContactForm, SupportDetails, ContactPanels } from "@/components/contact/contact-sections";
export default function Contact() {
  return (
    <MarketplaceLayout active="contact" height={1060} footerY={742}>
      <Heading
        variant="page"
        title="We're here to help"
        description="Have a question about your listing, an order or the marketplace?"
      />
      <ContactPanels>
        <ContactForm />
        <SupportDetails />
      </ContactPanels>
    </MarketplaceLayout>
  );
}

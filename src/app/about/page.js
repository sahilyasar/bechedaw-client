import { MarketplaceLayout } from "@/components/marketplace-layout";
import { Purpose, OurStory, MissionAndVision, Values } from "@/components/about/about-sections";
export default function About() {
  return (
    <MarketplaceLayout active="about" height={1626} footerY={1308}>
      <Purpose />
      <OurStory />
      <MissionAndVision />
      <Values />
    </MarketplaceLayout>
  );
}

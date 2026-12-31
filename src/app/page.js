import { ScreenGroup } from "@/components/market";
import { HomeLayout } from "@/components/home/home-layout";
import { Banner } from "@/components/home/banner";
import { Categories } from "@/components/home/categories";
import { FeaturedListings } from "@/components/home/featured-listings";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhyBechedaw } from "@/components/home/why-bechedaw";
import { LatestListings } from "@/components/home/latest-listings";
import { SellerCTA } from "@/components/home/seller-cta";

export default function Home() {
  return (
    <ScreenGroup>
      <HomeLayout>
        <Banner />
        <Categories />
        <FeaturedListings />
        <HowItWorks />
        <WhyBechedaw />
        <LatestListings />
        <SellerCTA />
      </HomeLayout>
      <HomeLayout mobile>
        <Banner mobile />
        <Categories mobile />
        <FeaturedListings mobile />
        <HowItWorks mobile />
      </HomeLayout>
    </ScreenGroup>
  );
}

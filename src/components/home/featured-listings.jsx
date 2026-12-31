import { SectionHeading } from "../section-heading";
import { Text } from "../market";
import { Feed } from "../listing-card";
export function FeaturedListings({ mobile = false }) {
  if (mobile)
    return (
      <>
        <Text y={807} size={27} line={39} weight={700} color="#102d25">
          Featured finds
        </Text>
        <Feed y={864} layout="mobile" />
        <Feed y={1186} layout="mobile" offset={2} />
      </>
    );
  return (
    <>
      <SectionHeading
        y={833}
        title="Featured finds"
        description="Handpicked, approved listings worth a closer look."
        href="/listings"
        action="Browse all listings"
      />
      <Feed y={925} />
    </>
  );
}

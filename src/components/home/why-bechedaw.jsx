import { SectionHeading } from "../section-heading";
import { Box } from "../market";
import { InfoCard } from "../info-card";
export function WhyBechedaw() {
  return (
    <>
      <SectionHeading y={1706} title="Why Bechedaw?" description="Confidence every step of the way." />
      <Box y={1798} width={1312} height={140}>
        <InfoCard x={0} width={252} title="Verified sellers" description="Checked before they sell." />
        <InfoCard x={264} width={252} title="Moderated listings" description="Reviewed by our team." />
        <InfoCard x={528} width={252} title="Order tracking" description="Follow order updates." />
        <InfoCard x={792} width={252} title="Community reviews" description="Real buyer experiences." />
        <InfoCard
          x={1056}
          width={252}
          title="AI shopping assistant"
          description="Search the latest listings."
          href="/assistant"
        />
      </Box>
    </>
  );
}

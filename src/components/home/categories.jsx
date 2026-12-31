import { SectionHeading } from "../section-heading";
import { Text } from "../market";
import { CategoryRow } from "../listing-card";
export function Categories({ mobile = false }) {
  return (
    <>
      {mobile ? (
        <Text y={516} size={27} line={39} weight={700} color="#102d25">
          Shop by category
        </Text>
      ) : (
        <SectionHeading
          y={508}
          title="Shop by category"
          description="Find something for every part of your day."
          href="/categories"
          action="View all categories"
        />
      )}
      <CategoryRow mobile={mobile} y={mobile ? 573 : 600} />
    </>
  );
}

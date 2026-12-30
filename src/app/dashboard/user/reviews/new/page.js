import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Box, Text, Action, Photo, LabeledField } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="My Orders">
      <Heading variant="dashboard" title="Leave a review" description="Review your delivered order once." />
      <Box as={Card} y={86} width={1120} height={514} background="#ffffff" radius={12} border="#dfe7de">
        <Box x={25} y={25} width={1072} height={100}>
          <Box width={130} height={100} radius={8} clip>
            <Box y={-15.41} width={390} height={261.65} clip>
              <Photo src="/products.png" alt="Product image · iPhone 13" />
            </Box>
          </Box>
          <Box x={146} y={21} width={700} height={58}>
            <Text size={23} line={33} weight={700} color="#182923">
              iPhone 13 · 128GB
            </Text>
            <Text y={38} size={14} line={20} color="#66786d">
              {"Seller: Tanvir Hasan  •  Delivered 24 Dec 2026"}
            </Text>
          </Box>
        </Box>
        <Text x={25} y={143} size={17} line={25} weight={700} color="#182923">
          Your rating
        </Text>
        <Text x={25} y={186} size={32} line={37} weight={700} heading color="#14533f">
          ★ ★ ★ ★ ★
        </Text>
        <LabeledField
          id="field-1"
          x={25}
          y={241}
          width={1072}
          label="Write a review"
          placeholder="Share your experience with this seller"
          multilineHeight={160}
        />
        <Action x={25} y={445} width={180} height={44} background="#14533f" color="#ffffff" href="/dashboard/user/reviews">
          Submit review
        </Action>
      </Box>
    </DashboardScreen>
  );
}

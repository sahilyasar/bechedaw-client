import { Card } from "@/components/ui/card";
import { Screen, Box, Text } from "@/components/market";
import { Navbar15, FooterLinks8 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1056} background="#f6f8f4">
        <Navbar15 />
        <Box x={64} y={150} width={1312} height={546}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Marketplace terms
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              A draft information page for this UI/UX prototype.
            </Text>
          </Box>
          <Box as={Card} y={94} width={1312} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={17} y={17} size={19} line={28} weight={700} color="#182923">
              Buying
            </Text>
            <Text x={17} y={53} size={15} line={22} color="#66786d">
              Review listing information and condition before placing an order.
            </Text>
          </Box>
          <Box as={Card} y={214} width={1312} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={17} y={17} size={19} line={28} weight={700} color="#182923">
              Selling
            </Text>
            <Text x={17} y={53} size={15} line={22} color="#66786d">
              Sellers must be approved before creating listings, and new listings require moderation.
            </Text>
          </Box>
          <Box as={Card} y={334} width={1312} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={17} y={17} size={19} line={28} weight={700} color="#182923">
              Payments
            </Text>
            <Text x={17} y={53} size={15} line={22} color="#66786d">
              Use the marketplace checkout and verify your payment status.
            </Text>
          </Box>
          <Box as={Card} y={454} width={1312} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={17} y={17} size={19} line={28} weight={700} color="#182923">
              Reviews
            </Text>
            <Text x={17} y={53} size={15} line={22} color="#66786d">
              Provide honest feedback after an order is delivered.
            </Text>
          </Box>
        </Box>
        <Box y={738} width={1440} height={318} background="#102d25">
          <FooterLinks8 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

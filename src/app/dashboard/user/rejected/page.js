import { Screen, Box, Text, Action } from "@/components/market";
import { Navbar7 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Navbar7 />
        <Box x={380} y={220} width={680} height={360} background="#ffffff" radius={12} border="#dfe7de">
          <Box x={31} y={31} width={72} height={29} background="#fce8e7" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
              Rejected
            </Text>
          </Box>
          <Text x={31} y={76} size={30} line={35} weight={700} heading color="#102d25">
            Seller application not approved
          </Text>
          <Text x={31} y={127} size={16} line={23} color="#66786d">
            {"Your account remains a buyer. Review your application details before submitting\nagain."}
          </Text>
          <Text x={31} y={189} size={14} line={20} weight={500} color="#b73839">
            Reason: Verification document was incomplete.
          </Text>
          <Action x={31} y={225} width={620} height={44} background="#14533f" color="#ffffff" href="/become-a-seller">
            Update application
          </Action>
          <Action x={31} y={285} width={620} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Continue shopping
          </Action>
        </Box>
      </Screen>
    </>
  );
}

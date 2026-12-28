import { Screen, Box, Text } from "@/components/market";
import { Navbar14 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Navbar14 />
        <Box x={400} y={250} width={640} height={222} background="#ffffff" radius={12} border="#dfe7de">
          <Box x={240.5} y={39} width={159} height={29} background="#e5eefa" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#315e9a">
              •••  VERIFYING PAYMENT
            </Text>
          </Box>
          <Text x={135.21} y={86} size={30} line={35} weight={700} heading color="#102d25">
            Confirming your payment
          </Text>
          <Text x={47.08} y={139} size={15} line={22} color="#66786d">
            {"Please wait while your payment is securely verified. Do not refresh or close this\npage."}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

import { Screen, Box, Text, Action } from "@/components/market";
import { Navbar3 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={900} background="#f6f8f4">
        <Navbar3 />
        <Box x={390} y={200} width={660} height={362} background="#ffffff" radius={12} border="#dfe7de">
          <Box x={267} y={41} width={126} height={29} background="#fce8e7" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
              !  PAYMENT FAILED
            </Text>
          </Box>
          <Text x={85.36} y={90} size={32} line={37} weight={700} heading color="#102d25">
            {"Payment couldn't be completed"}
          </Text>
          <Text x={59.73} y={147} size={16} line={23} color="#66786d">
            {"No confirmed payment was recorded. Please try again or choose another\npayment option."}
          </Text>
          <Action x={40} y={213} width={580} height={44} background="#14533f" color="#ffffff" href="/checkout">
            Try again
          </Action>
          <Action x={40} y={277} width={580} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Continue browsing
          </Action>
        </Box>
      </Screen>
    </>
  );
}

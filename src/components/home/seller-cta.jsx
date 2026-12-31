import { Box, Text, Action } from "../market";
export function SellerCTA() {
  return (
    <Box y={2214} width={1312} height={164} background="#ddefc5" radius={16}>
      <Box x={28} y={48} width={920} height={68}>
        <Text size={32} line={37} weight={700} heading color="#102d25">
          {"Clear some space. Make someone's day."}
        </Text>
        <Text y={45} size={16} line={23} color="#14533f">
          Give your unused things a new home with a verified seller account.
        </Text>
      </Box>
      <Action x={978} y={60} width={200} height={44} background="#14533f" color="#ffffff" href="/register/seller">
        Start Selling
      </Action>
    </Box>
  );
}

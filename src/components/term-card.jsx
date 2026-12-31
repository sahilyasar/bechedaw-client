import { Box, Text } from "./market";
import { Card } from "./ui/card";
export function TermCard({ y, title, children }) {
  return (
    <Box as={Card} y={y} width={1312} height={92} background="#ffffff" radius={12} border="#dfe7de">
      <Text x={17} y={17} size={19} line={28} weight={700} color="#182923">
        {title}
      </Text>
      <Text x={17} y={53} size={15} line={22} color="#66786d">
        {children}
      </Text>
    </Box>
  );
}

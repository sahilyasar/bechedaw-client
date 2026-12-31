import { Box, Text } from "./market";
import { Card } from "./ui/card";
export function InfoCard({ x, width, title, description, href }) {
  return (
    <Box as={Card} x={x} width={width} height={140} background="#ffffff" radius={12} border="#dfe7de" href={href}>
      <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
        {title}
      </Text>
      <Text x={21} y={57} size={14} line={20} color="#66786d">
        {description}
      </Text>
    </Box>
  );
}

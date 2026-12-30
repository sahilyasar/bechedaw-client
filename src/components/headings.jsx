import { Box, Text } from "@/components/market";
const layouts = {
  page: { width: 1312, height: 66, titleSize: 32, titleLine: 37, descriptionY: 43, size: 16, line: 23 },
  section: { width: 1030, height: 64, titleSize: 32, titleLine: 37, descriptionY: 42, size: 15, line: 22 },
  dashboard: { width: 1120, height: 66, titleSize: 34, titleLine: 39, descriptionY: 44, size: 15, line: 22 },
};
export function Heading({ variant, title, description }) {
  const layout = layouts[variant];
  return (
    <Box width={layout.width} height={layout.height}>
      <Text size={layout.titleSize} line={layout.titleLine} weight={700} heading color="#102d25">
        {title}
      </Text>
      <Text y={layout.descriptionY} size={layout.size} line={layout.line} color="#66786d">
        {description}
      </Text>
    </Box>
  );
}

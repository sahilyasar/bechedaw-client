import { Box, Text, Photo } from "@/components/market";

export function Brand({ x, y, light = false, inactive = false }) {
  return (
    <Box x={x} y={y} width={166} height={35} href={inactive ? undefined : "/"}>
      <Text size={24} line={35} weight={700} color={light ? "#ffffff" : "#14533f"}>
        bechedaw
      </Text>
      <Text x={127} y={6} size={16} line={23} weight={700} color={light ? "#ddefc5" : "#14533f"}>
        .com
      </Text>
    </Box>
  );
}
export function BrandPanel({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={610} height={1080} background="#102d25">
      <Brand x={50} y={50} light />
      <Box x={50} y={109} width={510} height={340} radius={14} clip>
        <Photo src="/community.png" alt="Community lifestyle photo" />
      </Box>
      <Text x={50} y={473} size={43} line={50} weight={800} heading color="#ffffff">
        {"Find a new home\nfor good things."}
      </Text>
      <Text x={50} y={597} size={19} line={28} color="#ddefc5">
        {"Join a trusted community of people who buy, sell and\nreuse."}
      </Text>
      <Text x={50} y={677} size={14} line={20} weight={500} color="#ddefc5">
        {"Verified sellers  •  Secure transactions"}
      </Text>
    </Box>
  );
}

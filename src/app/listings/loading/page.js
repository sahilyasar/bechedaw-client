import { Heading } from "@/components/headings";
import { ListingSkeleton } from "@/components/listing-card";
import { Navbar } from "@/components/navbar";
import { Screen, Box } from "@/components/market";

export default function Page() {
  return (
    <Screen width={1440} height={980} background="#f6f8f4">
      <Navbar active="listings" inactive />
      <Box x={64} y={150} width={1312} height={524}>
        <Heading variant="page" title="Explore pre-owned goods" description="Loading marketplace listings…" />
        <Box y={94} width={1312} height={430}>
          <ListingSkeleton x={0} />
          <ListingSkeleton x={334} />
          <ListingSkeleton x={668} />
          <ListingSkeleton x={1002} />
        </Box>
      </Box>
    </Screen>
  );
}

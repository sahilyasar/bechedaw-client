import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="Overview">
      <Heading
        variant="dashboard"
        title="Application status · Pending"
        description="Your account may browse and buy, but listing tools are locked."
      />
      <Box as={Card} y={86} width={1120} height={307} background="#ffffff" radius={12} border="#dfe7de">
        <Badge className="status absolute" style={{ left: 29, top: 29, width: 67, background: "#fff0c9", color: "#9b6107" }}>
          Pending
        </Badge>
        <Text x={29} y={76} size={32} line={37} weight={700} heading color="#102d25">
          Your seller account is under review
        </Text>
        <Text x={29} y={131} size={16} line={23} color="#66786d">
          An administrator must approve your seller application before you can create listings or manage sales.
        </Text>
        <Action x={29} y={172} width={198} height={44} background="#14533f" color="#ffffff" href="/listings">
          Browse Listings
        </Action>
        <Action x={29} y={234} width={198} height={44} background="#dfe7de" color="#14533f" href="/">
          Back to website
        </Action>
      </Box>
    </DashboardScreen>
  );
}

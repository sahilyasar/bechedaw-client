import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <DashboardScreen role="BUYER" active="Become a Seller">
      <Heading
        variant="dashboard"
        title="Become a seller · Pending"
        description="Your seller application is being reviewed."
      />
      <Box as={Card} y={86} width={1120} height={366} background="#ffffff" radius={12} border="#dfe7de">
        <Badge className="status absolute" style={{ left: 29, top: 29, width: 67, background: "#fff0c9", color: "#9b6107" }}>
          Pending
        </Badge>
        <Text x={29} y={76} size={30} line={35} weight={700} heading color="#102d25">
          {"You're one step closer to selling."}
        </Text>
        <Text x={29} y={129} size={16} line={23} color="#66786d">
          {
            "Your application has been submitted. The admin will review your verification details. Until approval, you can continue to browse and buy\nproducts."
          }
        </Text>
        <Box as={Separator} x={29} y={193} width={1064} height={1} background="#dfe7de"></Box>
        <Text x={29} y={212} size={17} line={25} weight={500} color="#182923">
          {"Business name  ·  Sawda's Preloved Finds"}
        </Text>
        <Text x={29} y={255} size={14} line={20} color="#66786d">
          {"Requested on  ·  26 Dec 2026"}
        </Text>
        <Action x={29} y={293} width={190} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user">
          Back to dashboard
        </Action>
      </Box>
    </DashboardScreen>
  );
}

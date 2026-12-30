import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action, LabeledField } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Orders">
      <Heading
        variant="dashboard"
        title="Order details & refund"
        description="Review the payment, order history and refund request."
      />
      <Box y={86} width={1120} height={368}>
        <Box as={Card} y={14.5} width={662} height={339} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={25} y={25} size={26} line={38} weight={700} color="#102d25">
            #BD-1018 · Wireless headphones
          </Text>
          <Text x={25} y={77} size={15} line={22} color="#66786d">
            Buyer: Maliha S. • Seller: Rafi A.
          </Text>
          <Text x={25} y={113} size={23} line={33} weight={700} color="#14533f">
            Total paid · ৳ 4,200
          </Text>
          <Badge
            className="status absolute"
            style={{ left: 25, top: 160, width: 75, background: "#e8f1e8", color: "#14533f" }}
          >
            Delivered
          </Badge>
          <Text x={25} y={203} size={14} line={20} color="#66786d">
            Payment reference · TXN-1018
          </Text>
          <Box as={Separator} x={25} y={237} width={614} height={1} background="#dfe7de"></Box>
          <Text x={25} y={252} size={18} line={26} weight={700} color="#182923">
            Refund request
          </Text>
          <Text x={25} y={292} size={15} line={22} color="#66786d">
            Buyer reported that item condition did not match the description.
          </Text>
        </Box>
        <Box as={Card} x={680} width={440} height={368} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={25} y={25} size={22} line={32} weight={700} color="#182923">
            Resolve request
          </Text>
          <LabeledField
            id="field-1"
            x={25}
            y={71}
            width={392}
            label="Resolution note"
            placeholder="Enter a reason for the decision"
            multilineHeight={130}
          />
          <Action
            x={25}
            y={241}
            width={392}
            height={44}
            background="#b73839"
            color="#ffffff"
            href="/dashboard/admin/transactions"
          >
            Approve refund
          </Action>
          <Action x={25} y={299} width={392} height={44} background="#dfe7de" color="#14533f" href="/dashboard/admin/orders">
            Decline refund
          </Action>
        </Box>
      </Box>
    </DashboardScreen>
  );
}

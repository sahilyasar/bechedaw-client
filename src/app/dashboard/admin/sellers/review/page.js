import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action, LabeledField } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Sellers">
      <Heading
        variant="dashboard"
        title="Seller verification · Review"
        description="Validate the pending application before approving seller access."
      />
      <Box y={86} width={1120} height={420}>
        <Box as={Card} width={662} height={420} background="#ffffff" radius={12} border="#dfe7de">
          <Badge
            className="status absolute"
            style={{ left: 25, top: 25, width: 67, background: "#fff0c9", color: "#9b6107" }}
          >
            Pending
          </Badge>
          <Text x={25} y={70} size={26} line={38} weight={700} color="#182923">
            Ayesha Rahman
          </Text>
          <Text x={25} y={124} size={14} line={20} color="#66786d">
            Business name
          </Text>
          <Text x={25} y={160} size={17} line={25} weight={700} color="#182923">
            {"Ayesha's Preloved Finds"}
          </Text>
          <Text x={25} y={201} size={14} line={20} color="#66786d">
            Business description
          </Text>
          <Text x={25} y={237} size={16} line={23} color="#182923">
            I plan to sell carefully maintained furniture, books and electronics.
          </Text>
          <Box as={Separator} x={25} y={276} width={614} height={1} background="#dfe7de"></Box>
          <Text x={25} y={293} size={18} line={26} weight={700} color="#182923">
            Verification document
          </Text>
          <Box x={25} y={335} width={614} height={60} background="#f6f8f4" radius={8} border="#dfe7de">
            <Text x={13} y={20} size={14} line={20} weight={500} color="#182923">
              verification_document.pdf
            </Text>
            <Action x={415} y={8} width={176} height={44} background="#dfe7de" color="#14533f">
              View document
            </Action>
          </Box>
        </Box>
        <Box as={Card} x={680} width={440} height={399} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={25} y={25} size={22} line={32} weight={700} color="#182923">
            Decision
          </Text>
          <LabeledField
            id="field-1"
            x={25}
            y={71}
            width={392}
            label="Review note (optional)"
            placeholder="Add an internal note or rejection reason."
            multilineHeight={128}
          />
          <Action
            x={25}
            y={239}
            width={392}
            height={44}
            background="#14533f"
            color="#ffffff"
            href="/dashboard/admin/sellers"
          >
            Approve seller
          </Action>
          <Action
            x={25}
            y={297}
            width={392}
            height={44}
            background="#b73839"
            color="#ffffff"
            href="/dashboard/admin/sellers"
          >
            Reject application
          </Action>
          <Text x={25} y={355} size={13} line={19} color="#66786d">
            Approval enables the account to create product listings.
          </Text>
        </Box>
      </Box>
    </DashboardScreen>
  );
}

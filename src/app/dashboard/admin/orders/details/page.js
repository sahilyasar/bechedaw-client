import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { LabeledField, Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Orders" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Orders"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={106} height={42} href="/dashboard/admin/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={14} y={9} size={14} line={20} weight={700} color="#14533f">
                  A
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Admin  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={454}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Order details & refund
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Review the payment, order history and refund request.
            </Text>
          </Box>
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
              <Action
                x={25}
                y={299}
                width={392}
                height={44}
                background="#dfe7de"
                color="#14533f"
                href="/dashboard/admin/orders"
              >
                Decline refund
              </Action>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

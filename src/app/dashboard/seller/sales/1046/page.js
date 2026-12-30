import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action, Photo, LabeledField } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="My Sales">
      <Heading variant="dashboard" title="Sale details · #BD-1046" description="Confirm shipment and track this purchase." />
      <Box y={86} width={1120} height={398}>
        <Box as={Card} width={662} height={398} background="#ffffff" radius={12} border="#dfe7de">
          <Box x={25} y={25} width={614} height={110}>
            <Box width={154} height={110} radius={8} clip>
              <Box x={-154} y={-22.49} width={462} height={309.95} clip>
                <Photo src="/products.png" alt="Product image · MacBook Air M1" />
              </Box>
            </Box>
            <Box x={172} y={17} width={420} height={76}>
              <Text size={22} line={32} weight={700} color="#182923">
                MacBook Air M1
              </Text>
              <Text y={40} size={25} line={36} weight={700} color="#14533f">
                ৳ 56,000
              </Text>
            </Box>
          </Box>
          <Box as={Separator} x={25} y={153} width={614} height={1} background="#dfe7de"></Box>
          <Text x={25} y={172} size={18} line={26} weight={700} color="#182923">
            Buyer: Rafi Ahmed
          </Text>
          <Text x={25} y={216} size={16} line={23} color="#66786d">
            Shipping address: Dhanmondi, Dhaka
          </Text>
          <Badge
            className="status absolute"
            style={{ left: 25, top: 257, width: 45, background: "#e8f1e8", color: "#14533f" }}
          >
            Paid
          </Badge>
          <Text x={25} y={304} size={15} line={22} color="#66786d">
            Order status
          </Text>
          <Badge
            className="status absolute"
            style={{ left: 25, top: 344, width: 82, background: "#e5eefa", color: "#315e9a" }}
          >
            Confirmed
          </Badge>
        </Box>
        <Box as={Card} x={680} y={28} width={440} height={342} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={25} y={25} size={22} line={32} weight={700} color="#102d25">
            Ready to ship
          </Text>
          <Text x={25} y={71} size={15} line={22} color="#66786d">
            {"Pack the product carefully and confirm when it is\ndispatched."}
          </Text>
          <LabeledField
            id="field-1"
            x={25}
            y={129}
            width={392}
            label="Tracking/reference (optional)"
            placeholder="Enter reference"
          />
          <Action x={25} y={215} width={392} height={44} background="#14533f" color="#ffffff" href="/dashboard/seller/sales">
            Mark as Shipped
          </Action>
          <Action x={25} y={273} width={392} height={44} background="#dfe7de" color="#14533f" href="/dashboard/seller/sales">
            Mark as Delivered
          </Action>
        </Box>
      </Box>
    </DashboardScreen>
  );
}

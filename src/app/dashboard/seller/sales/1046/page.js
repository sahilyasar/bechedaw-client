import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { LabeledField, Screen, Box, Text, Action, Photo } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="My Sales" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Seller  /  My Sales"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={149} height={42} href="/dashboard/seller/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={9.5} y={9} size={14} line={20} weight={700} color="#14533f">
                  TH
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Tanvir Hasan  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={484}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Sale details · #BD-1046
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Confirm shipment and track this purchase.
            </Text>
          </Box>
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
              <Action
                x={25}
                y={215}
                width={392}
                height={44}
                background="#14533f"
                color="#ffffff"
                href="/dashboard/seller/sales"
              >
                Mark as Shipped
              </Action>
              <Action
                x={25}
                y={273}
                width={392}
                height={44}
                background="#dfe7de"
                color="#14533f"
                href="/dashboard/seller/sales"
              >
                Mark as Delivered
              </Action>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LabeledField, Screen, Box, Text, Action, Photo } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Listings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Listings"}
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
        <Box x={284} y={104} width={1120} height={614}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Listing approval · Review
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Verify that the listing is appropriate and complete.
            </Text>
          </Box>
          <Box y={86} width={1120} height={528}>
            <Box as={Card} width={662} height={528} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={25} y={25} width={614} height={300} radius={8} clip>
                <Box y={-776.83} width={1842} height={1235.77} clip>
                  <Photo src="/products.png" alt="Product image · Mirrorless camera" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 25, top: 341, width: 67, background: "#fff0c9", color: "#9b6107" }}
              >
                Pending
              </Badge>
              <Text x={25} y={386} size={30} line={35} weight={700} heading color="#182923">
                Mirrorless camera
              </Text>
              <Text x={25} y={437} size={19} line={28} weight={700} color="#14533f">
                ৳ 29,000 · Used · Chattogram
              </Text>
              <Text x={25} y={481} size={15} line={22} color="#66786d">
                Seller: Tanvir Hasan · Includes lens and strap.
              </Text>
            </Box>
            <Box as={Card} x={680} width={440} height={482} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={22} line={32} weight={700} color="#182923">
                Review listing
              </Text>
              <LabeledField
                id="field-1"
                x={25}
                y={71}
                width={392}
                label="Feedback / reason"
                placeholder="Add a review note."
                multilineHeight={128}
              />
              <Action
                x={25}
                y={239}
                width={392}
                height={44}
                background="#14533f"
                color="#ffffff"
                href="/dashboard/admin/listings"
              >
                Approve listing
              </Action>
              <Action
                x={25}
                y={297}
                width={392}
                height={44}
                background="#b73839"
                color="#ffffff"
                href="/dashboard/admin/listings"
              >
                Reject listing
              </Action>
              <Action
                x={25}
                y={355}
                width={392}
                height={44}
                background="#dfe7de"
                color="#14533f"
                href="/dashboard/admin/listings"
              >
                Feature listing
              </Action>
              <Action
                x={25}
                y={413}
                width={392}
                height={44}
                background="#dfe7de"
                color="#14533f"
                href="/dashboard/admin/listings"
              >
                Remove listing
              </Action>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

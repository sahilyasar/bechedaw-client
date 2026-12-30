import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action } from "@/components/market";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Box x={64} y={100} width={1312} height={83}>
          <Text size={36} line={42} weight={700} heading color="#102d25">
            My listings
          </Text>
          <Text y={60} size={16} line={23} color="#182923">
            Manage listings and inventory
          </Text>
        </Box>
        <Box width={1440} height={980} background="#102d25"></Box>
        <Box as={Card} x={440} y={300} width={560} height={263} background="#ffffff" radius={12} border="#dfe7de">
          <Badge
            className="status absolute"
            style={{ left: 29, top: 29, width: 147, background: "#fce8e7", color: "#b73839" }}
          >
            DESTRUCTIVE ACTION
          </Badge>
          <Text x={29} y={76} size={28} line={32} weight={700} heading color="#182923">
            Delete this listing?
          </Text>
          <Text x={29} y={126} size={16} line={23} color="#66786d">
            {"This will remove the listing from your active inventory. Existing order\nhistory will remain intact."}
          </Text>
          <Box x={29} y={190} width={504} height={44}>
            <Action width={245} height={44} background="#dfe7de" color="#14533f" href="/dashboard/seller/listings/edit">
              Cancel
            </Action>
            <Action x={259} width={245} height={44} background="#b73839" color="#ffffff" href="/dashboard/seller/listings">
              Delete listing
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

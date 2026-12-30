import { Badge } from "@/components/ui/badge";
import { LabeledField, Screen, Box, Text, Action } from "@/components/market";
import { MobileNavigation4 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={390} height={792} background="#f6f8f4">
        <MobileNavigation4 />
        <Box x={16} y={138} width={358} height={606}>
          <Text size={28} line={32} weight={700} heading color="#102d25">
            Filters
          </Text>
          <Text y={50} size={16} line={23} weight={700} color="#182923">
            Category
          </Text>
          <Box y={91} width={358} height={29}>
            <Badge
              className="status absolute"
              style={{ left: 0, top: 0, width: 99, background: "#e8f1e8", color: "#14533f" }}
            >
              All categories
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 105, top: 0, width: 86, background: "#f6f8f4", color: "#66786d" }}
            >
              Electronics
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 197, top: 0, width: 74, background: "#f6f8f4", color: "#66786d" }}
            >
              Furniture
            </Badge>
          </Box>
          <Box y={138} width={358} height={29}>
            <Badge
              className="status absolute"
              style={{ left: 0, top: 0, width: 69, background: "#f6f8f4", color: "#66786d" }}
            >
              Vehicles
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 75, top: 0, width: 55, background: "#f6f8f4", color: "#66786d" }}
            >
              Books
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 136, top: 0, width: 65, background: "#f6f8f4", color: "#66786d" }}
            >
              Fashion
            </Badge>
          </Box>
          <Text y={185} size={16} line={23} weight={700} color="#182923">
            Condition
          </Text>
          <Box y={226} width={358} height={29}>
            <Badge
              className="status absolute"
              style={{ left: 0, top: 0, width: 46, background: "#e8f1e8", color: "#14533f" }}
            >
              New
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 52, top: 0, width: 70, background: "#f6f8f4", color: "#66786d" }}
            >
              Like new
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 128, top: 0, width: 50, background: "#f6f8f4", color: "#66786d" }}
            >
              Used
            </Badge>
          </Box>
          <Box y={273} width={358} height={29}>
            <Badge
              className="status absolute"
              style={{ left: 0, top: 0, width: 91, background: "#f6f8f4", color: "#66786d" }}
            >
              Refurbished
            </Badge>
          </Box>
          <Box y={320} width={358} height={72}>
            <LabeledField id="field-1" y={0} width={174} label="Minimum price" placeholder="৳ 0" dark />
            <LabeledField id="field-2" x={184} y={0} width={174} label="Maximum price" placeholder="৳ 60,000" dark />
          </Box>
          <LabeledField id="field-3" y={410} width={358} label="Location" placeholder="All locations ▾" dark />
          <Action y={500} width={358} height={44} background="#14533f" color="#ffffff" href="/listings">
            Apply filters
          </Action>
          <Action y={562} width={358} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Reset filters
          </Action>
        </Box>
      </Screen>
    </>
  );
}

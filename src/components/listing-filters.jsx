import { Card } from "@/components/ui/card";
import { Box, Text, Action, LabeledField, Field } from "@/components/market";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { InputGroup } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";

export function SearchControls({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={54}>
      <Box as={InputGroup} y={3} width={730} height={48} background="#ffffff" radius={8} border="#dfe7de">
        <Field
          x={13}
          y={13}
          width={690}
          height={22}
          label="Search"
          placeholder="Search iPhone, laptop, furniture…"
          size={15}
          color="#66786d"
        />
      </Box>
      <Action x={742} y={5} width={145} height={44} background="#14533f" color="#ffffff" href="/listings">
        Search
      </Action>
      <Action x={899} y={5} width={198} height={44} background="#dfe7de" color="#14533f">
        Newest first ▾
      </Action>
      <Action x={1109} y={5} width={192} height={44} background="#dfe7de" color="#14533f">
        Grid view
      </Action>
    </Box>
  );
}

export function ListingFilters({ applyHref }) {
  return (
    <Box as={Card} width={262} height={1148} background="#ffffff" radius={12} border="#dfe7de">
      <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
        Filters
      </Text>
      <Action x={19} y={65} width={226} height={44} background="#dfe7de" color="#14533f">
        Reset filters
      </Action>
      <Box as={Separator} x={19} y={126} width={226} height={1} background="#dfe7de"></Box>
      <Text x={19} y={144} size={15} line={22} weight={700} color="#182923">
        Category
      </Text>
      <FilterOptions
        y={183}
        labels={["All categories", "Electronics", "Furniture", "Vehicles", "Books", "Fashion", "Appliances"]}
      />
      <Box as={Separator} x={19} y={442} width={226} height={1} background="#dfe7de"></Box>
      <Text x={19} y={460} size={15} line={22} weight={700} color="#182923">
        Condition
      </Text>
      <FilterOptions y={499} labels={["New", "Like new", "Used", "Refurbished"]} />
      <Box as={Separator} x={19} y={647} width={226} height={1} background="#dfe7de"></Box>
      <Text x={19} y={665} size={15} line={22} weight={700} color="#182923">
        Location
      </Text>
      <FilterOptions y={704} labels={["All locations", "Dhaka", "Rajshahi", "Chattogram", "Sylhet"]} />
      <Box as={Separator} x={19} y={889} width={226} height={1} background="#dfe7de"></Box>
      <LabeledField id="field-1" x={19} y={907} width={226} label="Min price" placeholder="৳ 0" dark />
      <LabeledField id="field-2" x={19} y={996} width={226} label="Max price" placeholder="৳ 60,000" dark />
      <Action x={19} y={1085} width={226} height={44} background="#14533f" color="#ffffff" href={applyHref}>
        Apply filters
      </Action>
    </Box>
  );
}

function FilterOptions({ y, labels }) {
  return labels.map((label, index) => (
    <Label
      key={label}
      className="option"
      style={{ left: 19, top: y + index * 37, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
    >
      <Checkbox className="sr-only" />
      <span className="unchecked">{"□  " + label}</span>
      <span className="checked">{"☑  " + label}</span>
    </Label>
  ));
}

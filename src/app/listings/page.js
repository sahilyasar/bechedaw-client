import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { InputGroup } from "@/components/ui/input-group";
import { Pagination } from "@/components/ui/pagination";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { LabeledField, Screen, Box, Text, Action, Field, Photo } from "@/components/market";
import {
  PhoneCard,
  LaptopCard,
  ChairCard,
  CameraCard,
  Navbar2,
  SearchControls,
  BicycleCard,
  HeadphonesCard,
  FooterLinks2,
  MobileNavigation2,
} from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1834} background="#f6f8f4">
        <Navbar2 />
        <Box x={64} y={150} width={1312} height={1324}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Explore pre-owned goods
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Discover quality second-hand finds near you.
            </Text>
          </Box>
          <SearchControls y={94} />
          <Box y={176} width={1312} height={1148}>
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
              <Label
                className="option"
                style={{ left: 19, top: 183, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  All categories"}</span>
                <span className="checked">{"☑  All categories"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 220, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Electronics"}</span>
                <span className="checked">{"☑  Electronics"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 257, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Furniture"}</span>
                <span className="checked">{"☑  Furniture"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 294, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Vehicles"}</span>
                <span className="checked">{"☑  Vehicles"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 331, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Books"}</span>
                <span className="checked">{"☑  Books"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 368, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Fashion"}</span>
                <span className="checked">{"☑  Fashion"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 405, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Appliances"}</span>
                <span className="checked">{"☑  Appliances"}</span>
              </Label>
              <Box as={Separator} x={19} y={442} width={226} height={1} background="#dfe7de"></Box>
              <Text x={19} y={460} size={15} line={22} weight={700} color="#182923">
                Condition
              </Text>
              <Label
                className="option"
                style={{ left: 19, top: 499, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  New"}</span>
                <span className="checked">{"☑  New"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 536, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Like new"}</span>
                <span className="checked">{"☑  Like new"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 573, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Used"}</span>
                <span className="checked">{"☑  Used"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 610, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Refurbished"}</span>
                <span className="checked">{"☑  Refurbished"}</span>
              </Label>
              <Box as={Separator} x={19} y={647} width={226} height={1} background="#dfe7de"></Box>
              <Text x={19} y={665} size={15} line={22} weight={700} color="#182923">
                Location
              </Text>
              <Label
                className="option"
                style={{ left: 19, top: 704, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  All locations"}</span>
                <span className="checked">{"☑  All locations"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 741, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Dhaka"}</span>
                <span className="checked">{"☑  Dhaka"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 778, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Rajshahi"}</span>
                <span className="checked">{"☑  Rajshahi"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 815, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Chattogram"}</span>
                <span className="checked">{"☑  Chattogram"}</span>
              </Label>
              <Label
                className="option"
                style={{ left: 19, top: 852, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
              >
                <Checkbox className="sr-only" />
                <span className="unchecked">{"□  Sylhet"}</span>
                <span className="checked">{"☑  Sylhet"}</span>
              </Label>
              <Box as={Separator} x={19} y={889} width={226} height={1} background="#dfe7de"></Box>
              <LabeledField id="field-1" x={19} y={907} width={226} label="Min price" placeholder="৳ 0" dark />
              <LabeledField id="field-2" x={19} y={996} width={226} label="Max price" placeholder="৳ 60,000" dark />
              <Action x={19} y={1085} width={226} height={44} background="#14533f" color="#ffffff" href="/listings/empty">
                Apply filters
              </Action>
            </Box>
            <Box x={286} width={1026} height={1020}>
              <Box width={1026} height={30}>
                <Text y={4} size={15} line={22} weight={500} color="#66786d">
                  Showing 1–6 of 12 listings
                </Text>
                <Text x={666} y={5} size={14} line={20} weight={700} color="#14533f">
                  Sort: Newest ▾
                </Text>
              </Box>
              <Box y={50} width={1026} height={443}>
                <PhoneCard />
                <LaptopCard x={340} />
                <ChairCard x={680} />
              </Box>
              <Box y={513} width={1026} height={443}>
                <CameraCard />
                <BicycleCard x={340} />
                <HeadphonesCard x={680} />
              </Box>
              <Box as={Pagination} y={976} width={1026} height={44}>
                <Action x={402} width={48} height={44} background="#dfe7de" color="#14533f">
                  ←
                </Action>
                <Action x={460} width={48} height={44} background="#14533f" color="#ffffff">
                  1
                </Action>
                <Action x={518} width={48} height={44} background="#dfe7de" color="#14533f" href="/listings/page-2">
                  2
                </Action>
                <Action x={576} width={48} height={44} background="#dfe7de" color="#14533f" href="/listings/page-2">
                  →
                </Action>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box y={1516} width={1440} height={318} background="#102d25">
          <FooterLinks2 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
          </Text>
        </Box>
      </Screen>
      <Screen width={390} height={1373} background="#f6f8f4">
        <MobileNavigation2 />
        <Box x={16} y={138} width={358} height={1187}>
          <Text size={27} line={39} weight={700} color="#102d25">
            Explore listings
          </Text>
          <Text y={57} size={14} line={20} color="#66786d">
            Showing 1–6 of 12 listings
          </Text>
          <Box y={95} width={358} height={44}>
            <Action width={173} height={44} background="#dfe7de" color="#14533f" href="/listings/filters">
              Filters ▾
            </Action>
            <Action x={185} width={173} height={44} background="#dfe7de" color="#14533f">
              Newest ▾
            </Action>
          </Box>
          <Box y={157} width={358} height={304}>
            <Box
              as={Card}
              width={173}
              height={304}
              background="#ffffff"
              radius={12}
              border="#dfe7de"
              href="/listings/iphone-13"
            >
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 70, background: "#e8f1e8", color: "#14533f" }}
              >
                Like new
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                iPhone 13 · 128GB
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 38,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhaka
              </Text>
              <Box x={9} y={251} width={157} height={44} background="#dfe7de" radius={8}>
                <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#14533f" }}>
                  Details
                </span>
              </Box>
            </Box>
            <Box as={Card} x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-157} y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · MacBook Air M1" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                MacBook Air M1
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 56,000
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhanmondi
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
          <Box y={479} width={358} height={304}>
            <Box as={Card} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-314} y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 70, background: "#e8f1e8", color: "#14533f" }}
              >
                Like new
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Accent lounge chair
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 7,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Rajshahi
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
            <Box as={Card} x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Mirrorless camera" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Mirrorless camera
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 29,000
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Chattogram
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
          <Box y={801} width={358} height={324}>
            <Box as={Card} width={173} height={324} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-157} y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · City commuter bicycle" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                {"City commuter\nbicycle"}
              </Text>
              <Text x={9} y={214} size={19} line={28} weight={700} color="#14533f">
                ৳ 12,500
              </Text>
              <Text x={9} y={248} size={12} line={17} color="#66786d">
                Dhaka
              </Text>
              <Action x={9} y={271} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
            <Box as={Card} x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-314} y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Wireless headphones" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 91, background: "#e8f1e8", color: "#14533f" }}
              >
                Refurbished
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Wireless headphones
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 4,200
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Sylhet
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
          <Box as={Pagination} y={1143} width={358} height={44}>
            <Action x={91} width={52} height={44} background="#14533f" color="#ffffff">
              1
            </Action>
            <Action x={153} width={52} height={44} background="#dfe7de" color="#14533f">
              2
            </Action>
            <Action x={215} width={52} height={44} background="#dfe7de" color="#14533f">
              →
            </Action>
          </Box>
        </Box>
      </Screen>
      <Screen width={768} height={1650} background="#f6f8f4">
        <Box width={768} height={108} background="#ffffff">
          <Box x={24} y={24} width={720} height={44}>
            <Box y={4.5} width={166} height={35} href="/">
              <Text size={24} line={35} weight={700} color="#14533f">
                bechedaw
              </Text>
              <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
                .com
              </Text>
            </Box>
            <Action x={311} width={118} height={44} background="#dfe7de" color="#14533f">
              Menu
            </Action>
            <Action x={574} width={140} height={44} background="#dfe7de" color="#14533f">
              My account
            </Action>
          </Box>
          <Box as={InputGroup} x={24} y={76} width={720} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
            <Field
              x={13}
              y={11}
              width={680}
              height={22}
              label="Search"
              placeholder="Search listings…"
              size={15}
              color="#66786d"
            />
          </Box>
        </Box>
        <Box x={24} y={142} width={720} height={1083}>
          <Text size={34} line={39} weight={700} heading color="#102d25">
            Browse listings
          </Text>
          <Box y={61} width={720} height={44}>
            <Action width={210} height={44} background="#dfe7de" color="#14533f">
              Filter categories
            </Action>
            <Action x={226} width={210} height={44} background="#dfe7de" color="#14533f">
              Price range
            </Action>
            <Action x={452} width={268} height={44} background="#dfe7de" color="#14533f">
              Newest first
            </Action>
          </Box>
          <Box y={127} width={720} height={304}>
            <Box as={Card} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box y={-110.06} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 70, background: "#e8f1e8", color: "#14533f" }}
              >
                Like new
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                iPhone 13 · 128GB
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 38,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhaka
              </Text>
              <Action x={9} y={251} width={336} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
            <Box as={Card} x={368} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-336} y={-110.06} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · MacBook Air M1" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                MacBook Air M1
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 56,000
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhanmondi
              </Text>
              <Action x={9} y={251} width={336} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
          <Box y={453} width={720} height={304}>
            <Box as={Card} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-672} y={-110.06} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 70, background: "#e8f1e8", color: "#14533f" }}
              >
                Like new
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Accent lounge chair
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 7,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Rajshahi
              </Text>
              <Action x={9} y={251} width={336} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
            <Box as={Card} x={368} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box y={-448.19} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · Mirrorless camera" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Mirrorless camera
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 29,000
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Chattogram
              </Text>
              <Action x={9} y={251} width={336} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
          <Box y={779} width={720} height={304}>
            <Box as={Card} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-336} y={-448.19} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · City commuter bicycle" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                City commuter bicycle
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 12,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhaka
              </Text>
              <Action x={9} y={251} width={336} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
            <Box as={Card} x={368} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-672} y={-448.19} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · Wireless headphones" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 91, background: "#e8f1e8", color: "#14533f" }}
              >
                Refurbished
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Wireless headphones
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 4,200
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Sylhet
              </Text>
              <Action x={9} y={251} width={336} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

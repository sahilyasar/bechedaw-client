import { Screen, Box, Text, Action, Field, Photo } from "@/components/market";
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
            <Box width={262} height={1148} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Filters
              </Text>
              <Action x={19} y={65} width={226} height={44} background="#dfe7de" color="#14533f">
                Reset filters
              </Action>
              <Box x={19} y={126} width={226} height={1} background="#dfe7de"></Box>
              <Text x={19} y={144} size={15} line={22} weight={700} color="#182923">
                Category
              </Text>
              <Text x={19} y={183} size={14} line={20} color="#66786d">
                □  All categories
              </Text>
              <Text x={19} y={220} size={14} line={20} color="#66786d">
                □  Electronics
              </Text>
              <Text x={19} y={257} size={14} line={20} color="#66786d">
                □  Furniture
              </Text>
              <Text x={19} y={294} size={14} line={20} color="#66786d">
                □  Vehicles
              </Text>
              <Text x={19} y={331} size={14} line={20} color="#66786d">
                □  Books
              </Text>
              <Text x={19} y={368} size={14} line={20} color="#66786d">
                □  Fashion
              </Text>
              <Text x={19} y={405} size={14} line={20} color="#66786d">
                □  Appliances
              </Text>
              <Box x={19} y={442} width={226} height={1} background="#dfe7de"></Box>
              <Text x={19} y={460} size={15} line={22} weight={700} color="#182923">
                Condition
              </Text>
              <Text x={19} y={499} size={14} line={20} color="#66786d">
                □  New
              </Text>
              <Text x={19} y={536} size={14} line={20} color="#66786d">
                □  Like new
              </Text>
              <Text x={19} y={573} size={14} line={20} color="#66786d">
                □  Used
              </Text>
              <Text x={19} y={610} size={14} line={20} color="#66786d">
                □  Refurbished
              </Text>
              <Box x={19} y={647} width={226} height={1} background="#dfe7de"></Box>
              <Text x={19} y={665} size={15} line={22} weight={700} color="#182923">
                Location
              </Text>
              <Text x={19} y={704} size={14} line={20} color="#66786d">
                □  All locations
              </Text>
              <Text x={19} y={741} size={14} line={20} color="#66786d">
                □  Dhaka
              </Text>
              <Text x={19} y={778} size={14} line={20} color="#66786d">
                □  Rajshahi
              </Text>
              <Text x={19} y={815} size={14} line={20} color="#66786d">
                □  Chattogram
              </Text>
              <Text x={19} y={852} size={14} line={20} color="#66786d">
                □  Sylhet
              </Text>
              <Box x={19} y={889} width={226} height={1} background="#dfe7de"></Box>
              <Box x={19} y={907} width={226} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Min price
                </Text>
                <Box y={26} width={226} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={202}
                    height={44}
                    label="Min price"
                    placeholder="৳ 0"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
              <Box x={19} y={996} width={226} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Max price
                </Text>
                <Box y={26} width={226} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={202}
                    height={44}
                    label="Max price"
                    placeholder="৳ 60,000"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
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
              <Box y={976} width={1026} height={44}>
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
            © 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram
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
            <Box width={173} height={304} background="#ffffff" radius={12} border="#dfe7de" href="/listings/iphone-13">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Box x={9} y={133} width={70} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Like new
                </Text>
              </Box>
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
            <Box x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-157} y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · MacBook Air M1" />
                </Box>
              </Box>
              <Box x={9} y={133} width={50} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Used
                </Text>
              </Box>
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
            <Box width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-314} y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Box x={9} y={133} width={70} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Like new
                </Text>
              </Box>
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
            <Box x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Mirrorless camera" />
                </Box>
              </Box>
              <Box x={9} y={133} width={50} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Used
                </Text>
              </Box>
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
            <Box width={173} height={324} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-157} y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · City commuter bicycle" />
                </Box>
              </Box>
              <Box x={9} y={133} width={50} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Used
                </Text>
              </Box>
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
            <Box x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-314} y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Wireless headphones" />
                </Box>
              </Box>
              <Box x={9} y={133} width={91} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Refurbished
                </Text>
              </Box>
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
          <Box y={1143} width={358} height={44}>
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
          <Box x={24} y={76} width={720} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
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
            <Box width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box y={-110.06} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Box x={9} y={133} width={70} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Like new
                </Text>
              </Box>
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
            <Box x={368} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-336} y={-110.06} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · MacBook Air M1" />
                </Box>
              </Box>
              <Box x={9} y={133} width={50} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Used
                </Text>
              </Box>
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
            <Box width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-672} y={-110.06} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Box x={9} y={133} width={70} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Like new
                </Text>
              </Box>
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
            <Box x={368} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box y={-448.19} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · Mirrorless camera" />
                </Box>
              </Box>
              <Box x={9} y={133} width={50} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Used
                </Text>
              </Box>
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
            <Box width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-336} y={-448.19} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · City commuter bicycle" />
                </Box>
              </Box>
              <Box x={9} y={133} width={50} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Used
                </Text>
              </Box>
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
            <Box x={368} width={352} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={336} height={118} radius={8} clip>
                <Box x={-672} y={-448.19} width={1008} height={676.25} clip>
                  <Photo src="/products.png" alt="Product image · Wireless headphones" />
                </Box>
              </Box>
              <Box x={9} y={133} width={91} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Refurbished
                </Text>
              </Box>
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

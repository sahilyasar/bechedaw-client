import { Screen, Box, Text, Action, Field, Photo } from "@/components/market";
import { SearchControls, FooterLinks3, Navbar12 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1834} background="#f6f8f4">
        <Navbar12 />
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
              <Action x={19} y={65} width={226} height={44} background="#dfe7de" color="#14533f" href="/listings">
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
              <Action x={19} y={1085} width={226} height={44} background="#14533f" color="#ffffff">
                Apply filters
              </Action>
            </Box>
            <Box x={286} width={1026} height={1020}>
              <Box width={1026} height={30}>
                <Text y={4} size={15} line={22} weight={500} color="#66786d">
                  Showing 7–12 of 12 listings
                </Text>
                <Text x={666} y={5} size={14} line={20} weight={700} color="#14533f">
                  Sort: Newest ▾
                </Text>
              </Box>
              <Box y={50} width={1026} height={443}>
                <Box width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
                  <Box x={1} y={1} width={310} height={216} clip>
                    <Box y={-47.98} width={930} height={623.92} clip>
                      <Photo src="/more-products.png" alt="Photo atlas" />
                    </Box>
                  </Box>
                  <Box x={1} y={217} width={310} height={225}>
                    <Box x={14} y={14} width={282} height={22}>
                      <Box y={-3.5} width={50} height={29} background="#e8f1e8" radius={6}>
                        <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                          Used
                        </Text>
                      </Box>
                      <Text x={58} y={2.5} size={12} line={17} color="#66786d">
                        Books
                      </Text>
                    </Box>
                    <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
                      Book bundle · 4 titles
                    </Text>
                    <Text x={14} y={75} size={13} line={19} color="#66786d">
                      Well cared for, light wear.
                    </Text>
                    <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
                      ৳ 1,100
                    </Text>
                    <Text x={14} y={143} size={12} line={17} color="#66786d">
                      Dhaka • Verified seller
                    </Text>
                    <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
                      View Details
                    </Action>
                  </Box>
                </Box>
                <Box x={340} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
                  <Box x={1} y={1} width={310} height={216} clip>
                    <Box x={-310} y={-47.98} width={930} height={623.92} clip>
                      <Photo src="/more-products.png" alt="Photo atlas" />
                    </Box>
                  </Box>
                  <Box x={1} y={217} width={310} height={225}>
                    <Box x={14} y={14} width={282} height={22}>
                      <Box y={-3.5} width={70} height={29} background="#e8f1e8" radius={6}>
                        <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                          Like new
                        </Text>
                      </Box>
                      <Text x={78} y={2.5} size={12} line={17} color="#66786d">
                        Fashion
                      </Text>
                    </Box>
                    <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
                      Canvas backpack
                    </Text>
                    <Text x={14} y={75} size={13} line={19} color="#66786d">
                      Roomy and lightly used.
                    </Text>
                    <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
                      ৳ 2,400
                    </Text>
                    <Text x={14} y={143} size={12} line={17} color="#66786d">
                      Rajshahi • Verified seller
                    </Text>
                    <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
                      View Details
                    </Action>
                  </Box>
                </Box>
                <Box x={680} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
                  <Box x={1} y={1} width={310} height={216} clip>
                    <Box x={-620} y={-47.98} width={930} height={623.92} clip>
                      <Photo src="/more-products.png" alt="Photo atlas" />
                    </Box>
                  </Box>
                  <Box x={1} y={217} width={310} height={225}>
                    <Box x={14} y={14} width={282} height={22}>
                      <Box y={-3.5} width={50} height={29} background="#e8f1e8" radius={6}>
                        <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                          Used
                        </Text>
                      </Box>
                      <Text x={58} y={2.5} size={12} line={17} color="#66786d">
                        Home Appliances
                      </Text>
                    </Box>
                    <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
                      Countertop blender
                    </Text>
                    <Text x={14} y={75} size={13} line={19} color="#66786d">
                      Fully working, cleaned.
                    </Text>
                    <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
                      ৳ 3,200
                    </Text>
                    <Text x={14} y={143} size={12} line={17} color="#66786d">
                      Dhaka • Verified seller
                    </Text>
                    <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
                      View Details
                    </Action>
                  </Box>
                </Box>
              </Box>
              <Box y={513} width={1026} height={443}>
                <Box width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
                  <Box x={1} y={1} width={310} height={216} clip>
                    <Box y={-359.94} width={930} height={623.92} clip>
                      <Photo src="/more-products.png" alt="Photo atlas" />
                    </Box>
                  </Box>
                  <Box x={1} y={217} width={310} height={225}>
                    <Box x={14} y={14} width={282} height={22}>
                      <Box y={-3.5} width={50} height={29} background="#e8f1e8" radius={6}>
                        <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                          Used
                        </Text>
                      </Box>
                      <Text x={58} y={2.5} size={12} line={17} color="#66786d">
                        Furniture
                      </Text>
                    </Box>
                    <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
                      Compact study desk
                    </Text>
                    <Text x={14} y={75} size={13} line={19} color="#66786d">
                      Solid top, sturdy legs.
                    </Text>
                    <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
                      ৳ 5,900
                    </Text>
                    <Text x={14} y={143} size={12} line={17} color="#66786d">
                      Chattogram • Verified seller
                    </Text>
                    <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
                      View Details
                    </Action>
                  </Box>
                </Box>
                <Box x={340} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
                  <Box x={1} y={1} width={310} height={216} clip>
                    <Box x={-310} y={-359.94} width={930} height={623.92} clip>
                      <Photo src="/more-products.png" alt="Photo atlas" />
                    </Box>
                  </Box>
                  <Box x={1} y={217} width={310} height={225}>
                    <Box x={14} y={14} width={282} height={22}>
                      <Box y={-3.5} width={50} height={29} background="#e8f1e8" radius={6}>
                        <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                          Used
                        </Text>
                      </Box>
                      <Text x={58} y={2.5} size={12} line={17} color="#66786d">
                        Vehicles
                      </Text>
                    </Box>
                    <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
                      Classic city bicycle
                    </Text>
                    <Text x={14} y={75} size={13} line={19} color="#66786d">
                      Basket and smooth gears.
                    </Text>
                    <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
                      ৳ 10,500
                    </Text>
                    <Text x={14} y={143} size={12} line={17} color="#66786d">
                      Sylhet • Verified seller
                    </Text>
                    <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
                      View Details
                    </Action>
                  </Box>
                </Box>
                <Box x={680} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
                  <Box x={1} y={1} width={310} height={216} clip>
                    <Box x={-620} y={-359.94} width={930} height={623.92} clip>
                      <Photo src="/more-products.png" alt="Photo atlas" />
                    </Box>
                  </Box>
                  <Box x={1} y={217} width={310} height={225}>
                    <Box x={14} y={14} width={282} height={22}>
                      <Box y={-3.5} width={70} height={29} background="#e8f1e8" radius={6}>
                        <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                          Like new
                        </Text>
                      </Box>
                      <Text x={78} y={2.5} size={12} line={17} color="#66786d">
                        Electronics
                      </Text>
                    </Box>
                    <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
                      Fitness smartwatch
                    </Text>
                    <Text x={14} y={75} size={13} line={19} color="#66786d">
                      Includes charging cable.
                    </Text>
                    <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
                      ৳ 2,950
                    </Text>
                    <Text x={14} y={143} size={12} line={17} color="#66786d">
                      Khulna • Verified seller
                    </Text>
                    <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
                      View Details
                    </Action>
                  </Box>
                </Box>
              </Box>
              <Box y={976} width={1026} height={44}>
                <Action x={402} width={48} height={44} background="#dfe7de" color="#14533f" href="/listings">
                  ←
                </Action>
                <Action x={460} width={48} height={44} background="#dfe7de" color="#14533f" href="/listings">
                  1
                </Action>
                <Action x={518} width={48} height={44} background="#14533f" color="#ffffff">
                  2
                </Action>
                <Action x={576} width={48} height={44} background="#dfe7de" color="#14533f">
                  →
                </Action>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box y={1516} width={1440} height={318} background="#102d25">
          <FooterLinks3 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            © 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram
          </Text>
        </Box>
      </Screen>
    </>
  );
}

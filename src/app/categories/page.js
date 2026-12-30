import { Card } from "@/components/ui/card";
import { Screen, Box, Text, Action, Photo } from "@/components/market";
import { PhoneCard, LaptopCard, CameraCard, HeadphonesCard, Navbar4, FooterLinks4 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1372} background="#f6f8f4">
        <Navbar4 />
        <Box x={64} y={150} width={1312} height={862}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Explore categories
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Shop by the things you need.
            </Text>
          </Box>
          <Box y={94} width={1312} height={205}>
            <Box as={Card} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Electronics
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Phones & gadgets
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={221} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-350} y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Furniture
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Home & living
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={442} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-175} y={-221.16} width={525} height={352.22} clip>
                  <Photo src="/products.png" alt="Product image · City commuter bicycle" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Vehicles
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Bikes & more
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={663} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/more-products.png" alt="Photo atlas" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Books
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Read & learn
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={884} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-175} y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/more-products.png" alt="Photo atlas" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Fashion
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Clothing & bags
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={1105} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-350} y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/more-products.png" alt="Photo atlas" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Appliances
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                For your home
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
          </Box>
          <Box y={327} width={1312} height={64}>
            <Box width={1030} height={64}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                Popular in electronics
              </Text>
              <Text y={42} size={15} line={22} color="#66786d">
                Explore frequently viewed electronics.
              </Text>
            </Box>
            <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href="/listings">
              See all electronics
            </Action>
          </Box>
          <Box y={419} width={1312} height={443}>
            <PhoneCard />
            <LaptopCard x={334} />
            <CameraCard x={668} />
            <HeadphonesCard x={1002} />
          </Box>
        </Box>
        <Box y={1054} width={1440} height={318} background="#102d25">
          <FooterLinks4 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

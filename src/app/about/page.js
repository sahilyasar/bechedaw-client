import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action, Photo } from "@/components/market";
import { Navbar5, FooterLinks5 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1626} background="#f6f8f4">
        <Navbar5 />
        <Box x={64} y={150} width={1312} height={1116}>
          <Box width={1312} height={420}>
            <Box y={47.5} width={632} height={325}>
              <Badge
                className="status absolute"
                style={{ left: 18, top: 18, width: 102, background: "#e8f1e8", color: "#14533f" }}
              >
                OUR PURPOSE
              </Badge>
              <Text x={18} y={65} size={46} line={53} weight={800} heading color="#102d25">
                {"A better way to buy and\nsell."}
              </Text>
              <Text x={18} y={189} size={19} line={28} color="#66786d">
                {
                  "Bechedaw.com makes it easier for people in Bangladesh to find\nquality second-hand goods and give unused products a new life."
                }
              </Text>
              <Action x={18} y={263} width={210} height={44} background="#14533f" color="#ffffff" href="/listings">
                Explore marketplace
              </Action>
            </Box>
            <Box x={664} width={648} height={420} radius={16} clip>
              <Photo src="/community.png" alt="Community lifestyle photo" />
            </Box>
          </Box>
          <Box y={448} width={1312} height={219} background="#e8f1e8" radius={16} clip>
            <Text x={36} y={36} size={13} line={19} weight={700} color="#14533f">
              OUR STORY
            </Text>
            <Text x={36} y={67} size={36} line={52} weight={700} heading color="#102d25">
              Good things deserve a second life.
            </Text>
            <Text x={36} y={131} size={18} line={26} color="#66786d">
              {
                "Useful items often sit unused while someone else is looking for exactly those things. Bechedaw.com is designed to bring buyers and\nsellers together across Bangladesh, making it easier to discover affordable pre-owned goods and pass on items that still have value."
              }
            </Text>
          </Box>
          <Box y={695} width={1312} height={161} radius={16} clip>
            <Box width={644} height={161} background="#ffffff" radius={16} border="#dfe7de" clip>
              <Text x={29} y={29} size={28} line={41} weight={700} heading color="#102d25">
                Our mission
              </Text>
              <Text x={29} y={82} size={17} line={25} color="#66786d">
                {"Make buying and selling pre-owned products simple, accessible and\nresponsible."}
              </Text>
            </Box>
            <Box x={668} width={644} height={161} background="#ffffff" radius={16} border="#dfe7de" clip>
              <Text x={29} y={29} size={28} line={41} weight={700} heading color="#102d25">
                Our vision
              </Text>
              <Text x={29} y={82} size={17} line={25} color="#66786d">
                {"Build a trusted community marketplace where useful products find new\nhomes instead of going to waste."}
              </Text>
            </Box>
          </Box>
          <Box y={884} width={1312} height={64}>
            <Box width={1030} height={64}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                Our values: built around trust
              </Text>
              <Text y={42} size={15} line={22} color="#66786d">
                A safer, more organized marketplace for everyone.
              </Text>
            </Box>
          </Box>
          <Box y={976} width={1312} height={140}>
            <Box as={Card} width={424} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Verified community
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Seller approval helps build confidence.
              </Text>
            </Box>
            <Box as={Card} x={444} width={424} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Responsible reuse
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Give products a second life.
              </Text>
            </Box>
            <Box as={Card} x={888} width={424} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Secure transactions
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Track payment and delivery in one place.
              </Text>
            </Box>
          </Box>
        </Box>
        <Box y={1308} width={1440} height={318} background="#102d25">
          <FooterLinks5 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

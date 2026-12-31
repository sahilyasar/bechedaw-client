import { Box, Text, Action, Photo } from "../market";
import { Badge } from "../ui/badge";
import { InfoCard } from "../info-card";
import { SectionHeading } from "../section-heading";

export function Purpose() {
  return (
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
  );
}
export function OurStory() {
  return (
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
  );
}
function Goal({ x, title, children }) {
  return (
    <Box x={x} width={644} height={161} background="#ffffff" radius={16} border="#dfe7de" clip>
      <Text x={29} y={29} size={28} line={41} weight={700} heading color="#102d25">
        {title}
      </Text>
      <Text x={29} y={82} size={17} line={25} color="#66786d">
        {children}
      </Text>
    </Box>
  );
}
export function MissionAndVision() {
  return (
    <Box y={695} width={1312} height={161} radius={16} clip>
      <Goal x={0} title="Our mission">
        {"Make buying and selling pre-owned products simple, accessible and\nresponsible."}
      </Goal>
      <Goal x={668} title="Our vision">
        {"Build a trusted community marketplace where useful products find new\nhomes instead of going to waste."}
      </Goal>
    </Box>
  );
}
export function Values() {
  return (
    <>
      <SectionHeading
        y={884}
        title="Our values: built around trust"
        description="A safer, more organized marketplace for everyone."
      />
      <Box y={976} width={1312} height={140}>
        <InfoCard x={0} width={424} title="Verified community" description="Seller approval helps build confidence." />
        <InfoCard x={444} width={424} title="Responsible reuse" description="Give products a second life." />
        <InfoCard x={888} width={424} title="Secure transactions" description="Track payment and delivery in one place." />
      </Box>
    </>
  );
}

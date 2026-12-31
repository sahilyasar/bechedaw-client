import { Box, Text, Action } from "../market";
import { InfoCard } from "../info-card";
import { Card } from "../ui/card";
function MobileStep({ y, title, description }) {
  return (
    <Box as={Card} y={y} width={358} height={73} background="#ffffff" radius={12} border="#dfe7de">
      <Text x={13} y={13} size={16} line={23} weight={700} color="#14533f">
        {title}
      </Text>
      <Text x={13} y={41} size={13} line={19} color="#66786d">
        {description}
      </Text>
    </Box>
  );
}
export function HowItWorks({ mobile = false }) {
  if (mobile)
    return (
      <>
        <Text y={1508} size={27} line={39} weight={700} color="#102d25">
          How it works
        </Text>
        <MobileStep y={1565} title="Create an account" description="Choose to buy or sell." />
        <MobileStep y={1656} title="Find or list a product" description="Browse or submit a listing." />
        <MobileStep y={1747} title="Save favourites" description="Keep finds on your wishlist." />
        <MobileStep y={1838} title="Receive and review" description="Confirm delivery and leave feedback." />
        <Action y={1929} width={358} height={44} background="#14533f" color="#ffffff" href="/assistant">
          Ask Bechedaw Assistant
        </Action>
      </>
    );
  return (
    <Box y={1396} width={1312} height={282} background="#e8f1e8" radius={16}>
      <Box x={28} y={28} width={1256} height={66}>
        <Text size={32} line={37} weight={700} heading color="#102d25">
          Good deals, made simple.
        </Text>
        <Text y={43} size={16} line={23} color="#66786d">
          From your first listing to your next great find.
        </Text>
      </Box>
      <Box x={28} y={114} width={1256} height={140}>
        <InfoCard x={0} width={300} title="Create an account" description="Choose to buy or sell." />
        <InfoCard x={318} width={300} title="Find or list a product" description="Browse nearby or publish your item." />
        <InfoCard x={636} width={300} title="Save favourites" description="Keep finds on your wishlist." />
        <InfoCard x={954} width={300} title="Receive & review" description={"Complete the order and share\nfeedback."} />
      </Box>
    </Box>
  );
}

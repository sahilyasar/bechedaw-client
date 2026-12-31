import { Box, Text, Action, Photo } from "../market";
import { Badge } from "../ui/badge";
export function Banner({ mobile = false }) {
  if (mobile)
    return (
      <Box width={358} height={498} background="#102d25" radius={14}>
        <Text x={18} y={18} size={34} line={39} weight={800} heading color="#ffffff">
          {"A second life for\ngreat things."}
        </Text>
        <Text x={18} y={110} size={16} line={23} color="#ddefc5">
          {"Discover quality pre-owned goods near\nyou."}
        </Text>
        <Action x={18} y={170} width={322} height={44} background="#14533f" color="#ffffff" href="/register">
          Start Selling
        </Action>
        <Action x={18} y={228} width={322} height={44} background="#dfe7de" color="#14533f" href="/listings">
          Explore Listings
        </Action>
        <Box x={18} y={286} width={322} height={194} radius={10} clip>
          <Photo src="/community.png" alt="Community lifestyle photo" />
        </Box>
      </Box>
    );
  return (
    <Box width={1312} height={480} background="#102d25" radius={20} clip>
      <Box width={642} height={480}>
        <Badge
          className="status absolute"
          style={{ left: 42, top: 64, width: 197, background: "#ddefc5", color: "#102d25" }}
        >
          SHOP SMARTER. LIVE LIGHTER.
        </Badge>
        <Text x={42} y={111} size={56} line={65} weight={800} heading color="#ffffff">
          {"A second life for\ngreat things."}
        </Text>
        <Text x={42} y={259} size={20} line={29} color="#ddefc5">
          {"Discover quality pre-owned goods near you, or turn the\nthings you no longer need into something valuable."}
        </Text>
        <Box x={42} y={335} width={360} height={44}>
          <Action width={168} height={44} background="#14533f" color="#ffffff" href="/register/seller">
            Start Selling
          </Action>
          <Action x={180} width={180} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Explore Listings
          </Action>
        </Box>
        <Text x={42} y={397} size={13} line={19} weight={500} color="#ddefc5">
          {"Verified sellers  •  Saved favourites  •  Community reviews"}
        </Text>
      </Box>
      <Box x={642} width={670} height={480} clip>
        <Photo src="/community.png" alt="Community lifestyle photo" />
      </Box>
    </Box>
  );
}

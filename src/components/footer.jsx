import { Brand } from "@/components/brand";
import { Box, Text, Action } from "@/components/market";

export function Footer({ y, compact = false }) {
  return (
    <Box y={y} width={1440} height={318} background="#102d25">
      <Box x={64} y={42} width={1312} height={186}>
        <Box y={48.5} width={300} height={89}>
          <Brand light />
          <Text y={45} size={15} line={22} color="#ddefc5">
            {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
          </Text>
        </Box>
        <Box x={372} y={37} width={148} height={112}>
          <Text size={15} line={22} weight={700} color="#ffffff">
            Explore
          </Text>
          <Text y={32} size={14} line={20} color="#ddefc5" href="/">
            Home
          </Text>
          <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
            Browse Listings
          </Text>
          <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
            Categories
          </Text>
        </Box>
        <Box x={592} y={37} width={148} height={112}>
          <Text size={15} line={22} weight={700} color="#ffffff">
            Support
          </Text>
          <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
            About Us
          </Text>
          <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
            Contact
          </Text>
          <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
            Terms of service
          </Text>
        </Box>
        <Box x={812} y={36} width={350} height={114}>
          <Text size={18} line={26} weight={700} color="#ffffff">
            Stay in the loop
          </Text>
          <Text y={38} size={14} line={20} color="#ddefc5">
            Get updates on great finds and marketplace news.
          </Text>
          <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
            <Text x={6} y={12} size={14} line={20} color="#66786d">
              Your email
            </Text>
            <Action x={202} y={compact ? 6 : 0} width={110} height={compact ? 32 : 44} background="#14533f" color="#ffffff">
              Subscribe
            </Action>
          </Box>
        </Box>
      </Box>
      <Text x={64} y={254} size={13} line={19} color="#ddefc5">
        {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
      </Text>
    </Box>
  );
}

export function MobileFooter() {
  return (
    <Box y={1991} width={358} height={131} background="#102d25" radius={12}>
      <Brand x={18} y={18} light />
      <Text x={18} y={65} size={13} line={19} color="#ddefc5">
        Home • Browse • Categories • About • Contact
      </Text>
      <Text x={18} y={96} size={12} line={17} color="#ddefc5">
        © 2026 Bechedaw.com
      </Text>
    </Box>
  );
}

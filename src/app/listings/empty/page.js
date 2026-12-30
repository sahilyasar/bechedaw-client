import { Empty } from "@/components/ui/empty";
import { Screen, Box, Text, Action } from "@/components/market";
import { Navbar12 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Navbar12 />
        <Box x={64} y={150} width={1312} height={564}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Explore pre-owned goods
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Search results for your filters.
            </Text>
          </Box>
          <Box as={Empty} y={94} width={1312} height={470} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={496.5} y={163} size={32} line={37} weight={700} heading color="#102d25">
              No matching listings
            </Text>
            <Text x={468.5} y={220} size={16} line={23} color="#66786d">
              Try a different search term, price range or location.
            </Text>
            <Action x={546} y={263} width={220} height={44} background="#14533f" color="#ffffff" href="/listings">
              Clear filters
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

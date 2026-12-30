import { Brand } from "@/components/brand";
import { ListingRow } from "@/components/listing-card";
import { MobileNavbar } from "@/components/navbar";
import { BrowseListings } from "@/components/browse-listings";
import { Screen, Box, Text, Action, Field } from "@/components/market";
import { InputGroup } from "@/components/ui/input-group";
import { Pagination } from "@/components/ui/pagination";

export default function Page() {
  return (
    <>
      <BrowseListings page={1} />
      <Screen width={390} height={1373} background="#f6f8f4">
        <MobileNavbar />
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
          <ListingRow y={157} spacing={185} items={["phone", "laptop"]} layout="mobile" />
          <ListingRow y={479} spacing={185} items={["chair", "camera"]} layout="mobile" />
          <ListingRow y={801} spacing={185} items={["bicycle", "headphones"]} layout="mobile" />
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
            <Brand y={4.5} />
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
          <ListingRow y={127} spacing={368} items={["phone", "laptop"]} layout="tablet" />
          <ListingRow y={453} spacing={368} items={["chair", "camera"]} layout="tablet" />
          <ListingRow y={779} spacing={368} items={["bicycle", "headphones"]} layout="tablet" />
        </Box>
      </Screen>
    </>
  );
}

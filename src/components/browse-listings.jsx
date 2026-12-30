import { Footer } from "@/components/footer";
import { Heading } from "@/components/headings";
import { ListingRow } from "@/components/listing-card";
import { SearchControls, ListingFilters } from "@/components/listing-filters";
import { Navbar } from "@/components/navbar";
import { Screen, Box, Text, Action } from "@/components/market";
import { Pagination } from "@/components/ui/pagination";

export function BrowseListings({ page }) {
  const secondPage = page === 2;
  return (
    <Screen width={1440} height={1834} background="#f6f8f4">
      <Navbar active="listings" />
      <Box x={64} y={150} width={1312} height={1324}>
        <Heading variant="page" title="Explore pre-owned goods" description="Discover quality second-hand finds near you." />
        <SearchControls y={94} />
        <Box y={176} width={1312} height={1148}>
          <ListingFilters applyHref={secondPage ? "/listings" : "/listings/empty"} />
          <Box x={286} width={1026} height={1020}>
            <Box width={1026} height={30}>
              <Text y={4} size={15} line={22} weight={500} color="#66786d">
                {secondPage ? "Showing 7–12 of 12 listings" : "Showing 1–6 of 12 listings"}
              </Text>
              <Text x={666} y={5} size={14} line={20} weight={700} color="#14533f">
                Sort: Newest ▾
              </Text>
            </Box>
            <ListingRow
              y={50}
              spacing={340}
              items={secondPage ? ["books", "bag", "blender"] : ["phone", "laptop", "chair"]}
            />
            <ListingRow
              y={513}
              spacing={340}
              items={secondPage ? ["desk", "cityBike", "watch"] : ["camera", "bicycle", "headphones"]}
            />
            <Box as={Pagination} y={976} width={1026} height={44}>
              {["←", "1", "2", "→"].map((label, index) => {
                const active = label === String(page);
                const target = index < 2 ? 1 : 2;
                const href = target === 1 ? "/listings" : "/listings/page-2";
                return (
                  <Action
                    key={label}
                    x={402 + index * 58}
                    width={48}
                    height={44}
                    background={active ? "#14533f" : "#dfe7de"}
                    color={active ? "#ffffff" : "#14533f"}
                    href={target === page ? undefined : href}
                  >
                    {label}
                  </Action>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Box>
      <Footer y={1516} />
    </Screen>
  );
}

import { Footer } from "@/components/footer";
import { Heading } from "@/components/headings";
import { CategoryRow, Feed } from "@/components/listing-card";
import { Navbar } from "@/components/navbar";
import { Screen, Box, Action } from "@/components/market";

export default function Page() {
  return (
    <Screen width={1440} height={1372} background="#f6f8f4">
      <Navbar active="categories" />
      <Box x={64} y={150} width={1312} height={862}>
        <Heading variant="page" title="Explore categories" description="Shop by the things you need." />
        <CategoryRow all y={94} />
        <Box y={327} width={1312} height={64}>
          <Heading variant="section" title="Popular listings" description="Explore frequently viewed listings." />
          <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href="/listings">
            See all electronics
          </Action>
        </Box>
        <Feed y={419} path="/listings?sort=popular&limit=4" />
      </Box>
      <Footer y={1054} />
    </Screen>
  );
}

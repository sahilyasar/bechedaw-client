import { Navbar } from "@/components/navbar";
import { Screen, Box } from "@/components/market";
import { Heading } from "@/components/headings";
import { Feed } from "@/components/listing-card";
import { Control, Save } from "@/components/controls";
export default function Assistant() {
  return (
    <Screen width={1440} height={1050} background="#f6f8f4">
      <Navbar active="assistant" />
      <Box x={64} y={150} width={1312}>
        <Heading
          variant="page"
          title="Shopping assistant"
          description="Chat is unavailable. Search the marketplace or browse the latest listings."
        />
        <form action="/listings" className="absolute top-28 w-full flex gap-3">
          <div className="grow">
            <Control name="search" placeholder="Search pre-owned goods" />
          </div>
          <Save>Search</Save>
        </form>
        <Feed y={240} path="/listings/latest?limit=4" />
      </Box>
    </Screen>
  );
}

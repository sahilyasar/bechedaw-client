"use client";
import { useSearchParams } from "next/navigation";
import { useApi, query } from "@/lib/api";
import { ScreenGroup, Screen, Box } from "../market";
import { Navbar, MobileNavbar } from "../navbar";
import { Footer } from "../footer";
import { Heading } from "../headings";
import { State } from "../controls";
import { SearchForm } from "./search-form";
import { Filters } from "./filters";
import { Results, Pagination } from "./results";

function SearchControls({ desktop, filters, search }) {
  if (!desktop)
    return (
      <>
        <h1 className="text-[27px] font-bold">Explore listings</h1>
        <details className="absolute top-[90px] z-10 bg-[#dfe7de] w-full rounded-lg max-h-[950px] overflow-auto">
          <summary className="p-3">Filters and sorting</summary>
          {filters}
        </details>
      </>
    );
  return (
    <>
      <Heading variant="page" title="Explore pre-owned goods" description="Discover quality second-hand finds near you." />
      <SearchForm search={search} />
      <Box y={176} width={262}>
        {filters}
      </Box>
    </>
  );
}
function CatalogLayout({ layout, width, request, values, filters }) {
  const desktop = layout === "desktop";
  const contentWidth = desktop ? 1026 : width - 32;
  return (
    <Screen width={width} height={desktop ? 1834 : 1373} background="#f6f8f4">
      {desktop ? <Navbar active="listings" /> : <MobileNavbar />}
      <Box x={desktop ? 64 : 16} y={desktop ? 150 : 138} width={desktop ? 1312 : width - 32} height={1200}>
        <SearchControls desktop={desktop} filters={filters} search={values.search} />
        <Box x={desktop ? 286 : 0} y={desktop ? 176 : 57} width={contentWidth}>
          <Results request={request} layout={layout} />
          <Box y={desktop ? 976 : 1080} width={contentWidth}>
            <Pagination data={request.data} values={values} />
          </Box>
        </Box>
      </Box>
      {desktop && <Footer y={1516} />}
    </Screen>
  );
}

export function Catalog() {
  const values = Object.fromEntries(useSearchParams());
  const request = useApi("/listings?" + query({ ...values, limit: 6 }), false);
  const categories = useApi("/categories", false);
  const filters = categories.data ? (
    <Filters categories={categories.data} values={values} />
  ) : (
    <State request={categories} />
  );
  return (
    <ScreenGroup>
      <CatalogLayout layout="desktop" width={1440} request={request} values={values} filters={filters} />
      <CatalogLayout layout="tablet" width={768} request={request} values={values} filters={filters} />
      <CatalogLayout layout="mobile" width={390} request={request} values={values} filters={filters} />
    </ScreenGroup>
  );
}

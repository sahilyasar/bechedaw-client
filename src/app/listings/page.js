"use client";
import { useSearchParams } from "next/navigation";
import { Footer } from "@/components/footer";
import { Heading } from "@/components/headings";
import { ListingRow } from "@/components/listing-card";
import { Navbar, MobileNavbar } from "@/components/navbar";
import { Screen, Box } from "@/components/market";
import { Control, conditions, Save, State } from "@/components/controls";
import { useApi, query } from "@/lib/api";

function Filters({ values, categories }) {
  return (
    <form action="/listings" className="grid gap-4 bg-white p-5 rounded-xl border border-[#dfe7de]">
      <h2 className="text-xl font-bold">Filters</h2>
      <Control name="search" placeholder="Search listings" defaultValue={values.search} />
      <Control name="category" label="Category" options={categories} empty="All categories" defaultValue={values.category} />
      <Control
        name="condition"
        label="Condition"
        options={conditions}
        empty="All conditions"
        defaultValue={values.condition}
      />
      <Control name="location" label="Location" defaultValue={values.location} />
      {["minPrice", "maxPrice"].map((name) => (
        <Control
          key={name}
          type="number"
          min="0"
          step=".01"
          name={name}
          label={name === "minPrice" ? "Minimum price" : "Maximum price"}
          defaultValue={values[name]}
        />
      ))}
      <Control
        name="sort"
        label="Sort"
        options={["newest", "popular", "priceAsc", "priceDesc"]}
        defaultValue={values.sort}
      />
      <Save>Apply filters</Save>
      <a href="/listings">Reset filters</a>
    </form>
  );
}
export default function Listings() {
  const values = Object.fromEntries(useSearchParams());
  const request = useApi("/listings?" + query({ ...values, limit: 6 }), false);
  const categories = useApi("/categories", false);
  const data = request.data;
  const filters = categories.data ? (
    <Filters categories={categories.data} values={values} />
  ) : (
    <State request={categories} />
  );
  const pages = data && (
    <nav className="flex justify-center items-center gap-4">
      {data.page > 1 && <a href={"/listings?" + query({ ...values, page: data.page - 1 })}>← Previous</a>}{" "}
      {data.total > 0 && (
        <span>
          Page {data.page} of {data.totalPages}
        </span>
      )}
      {data.page < data.totalPages && <a href={"/listings?" + query({ ...values, page: data.page + 1 })}>Next →</a>}
    </nav>
  );
  return (
    <>
      {["desktop", "tablet", "mobile"].map((layout) => {
        const desktop = layout === "desktop";
        const width = desktop ? 1440 : layout === "tablet" ? 768 : 390;
        const columns = desktop ? 3 : 2;
        return (
          <Screen key={layout} width={width} height={desktop ? 1834 : 1373} background="#f6f8f4">
            {desktop ? <Navbar active="listings" /> : <MobileNavbar />}
            <Box x={desktop ? 64 : 16} y={desktop ? 150 : 138} width={desktop ? 1312 : width - 32} height={1200}>
              {desktop ? (
                <>
                  <Heading
                    variant="page"
                    title="Explore pre-owned goods"
                    description="Discover quality second-hand finds near you."
                  />
                  <form action="/listings" className="absolute top-[94px] flex gap-3 w-full">
                    <div className="grow">
                      <Control name="search" placeholder="Search listings…" defaultValue={values.search} />
                    </div>
                    <Save>Search</Save>
                  </form>
                  <Box y={176} width={262}>
                    {filters}
                  </Box>
                </>
              ) : (
                <>
                  <h1 className="text-[27px] font-bold">Explore listings</h1>
                  <details className="absolute top-[90px] z-10 bg-[#dfe7de] w-full rounded-lg max-h-[950px] overflow-auto">
                    <summary className="p-3">Filters and sorting</summary>
                    {filters}
                  </details>
                </>
              )}
              <Box x={desktop ? 286 : 0} y={desktop ? 176 : 57} width={desktop ? 1026 : width - 32}>
                {data?.items.length ? (
                  <>
                    <p>
                      Showing {(data.page - 1) * 6 + 1}–{(data.page - 1) * 6 + data.items.length} of {data.total} listings
                    </p>
                    {data.items.map(
                      (item, i) =>
                        i % columns === 0 && (
                          <ListingRow
                            key={item._id}
                            layout={layout}
                            spacing={desktop ? 340 : layout === "tablet" ? 368 : 185}
                            items={data.items.slice(i, i + columns)}
                            y={(desktop ? 50 : 100) + (i / columns) * (desktop ? 463 : 322)}
                          />
                        ),
                    )}
                  </>
                ) : (
                  <State request={request} />
                )}
                <Box y={desktop ? 976 : 1080} width={desktop ? 1026 : width - 32}>
                  {pages}
                </Box>
              </Box>
            </Box>
            {desktop && <Footer y={1516} />}
          </Screen>
        );
      })}
    </>
  );
}

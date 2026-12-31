import { ListingRow } from "../listing-card";
import { State } from "../controls";
import { query } from "@/lib/api";

export function Pagination({ data, values }) {
  if (!data) return null;
  return (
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
}
export function Results({ request, layout }) {
  const data = request.data;
  if (!data?.items.length) return <State request={request} />;
  const desktop = layout === "desktop";
  const columns = desktop ? 3 : 2;
  const rows = [];
  for (let i = 0; i < data.items.length; i += columns) rows.push(data.items.slice(i, i + columns));
  return (
    <>
      <p>
        Showing {(data.page - 1) * 6 + 1}–{(data.page - 1) * 6 + data.items.length} of {data.total} listings
      </p>
      {rows.map((items, index) => (
        <ListingRow
          key={items[0]._id}
          layout={layout}
          spacing={desktop ? 340 : layout === "tablet" ? 368 : 185}
          items={items}
          y={desktop ? 50 + index * 463 : 100 + index * 322}
        />
      ))}
    </>
  );
}

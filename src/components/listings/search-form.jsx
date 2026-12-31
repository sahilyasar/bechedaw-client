import { Control, Save } from "../controls";
export function SearchForm({ search, placeholder = "Search listings…", top = 94 }) {
  return (
    <form action="/listings" className="absolute flex gap-3 w-full" style={{ top }}>
      <div className="grow">
        <Control name="search" placeholder={placeholder} defaultValue={search} />
      </div>
      <Save>Search</Save>
    </form>
  );
}

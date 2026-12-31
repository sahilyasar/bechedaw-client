import { Control, conditions, Save } from "../controls";
export function Filters({ values, categories }) {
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

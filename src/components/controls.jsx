"use client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
export const conditions = ["new", "like-new", "used", "refurbished"];
export function Control({ name, label, options, empty, type, ...props }) {
  const attr = {
    name,
    "aria-label": label || name,
    className: "h-[46px] rounded-lg bg-white px-3 border border-[#dfe7de] w-full text-sm",
    ...props,
  };
  return (
    <label className="grid gap-2 min-w-0 text-sm font-semibold">
      {label}
      {options ? (
        <select {...attr}>
          {empty && <option value="">{empty}</option>}
          {options.map((item) => (
            <option key={item._id || item} value={item._id || item}>
              {item.name || item}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <Textarea {...attr} rows={4} />
      ) : (
        <Input type={type} {...attr} />
      )}
    </label>
  );
}
export function Save({ children, light, ...props }) {
  return (
    <Button
      type="submit"
      className={
        "h-11 px-5 rounded-lg " +
        (light ? "bg-[#dfe7de] text-[#14533f] hover:bg-[#ddefc5]" : "bg-[#14533f] text-white hover:bg-[#102d25]")
      }
      {...props}
    >
      {children}
    </Button>
  );
}
export function State({ request }) {
  return (
    <p role="status" className="p-4">
      {request.error || (request.data ? "No results found." : "Loading…")}
    </p>
  );
}

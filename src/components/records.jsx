"use client";
import { MobileDashboard } from "./mobile-dashboard";
import { useSearchParams } from "next/navigation";
import { Workspace, Change, date } from "./workspace";
import { DashboardTable } from "./dashboard-table";
import { MetricRow, DashboardCharts } from "./dashboard-summary";
import { ScreenGroup, Box } from "./market";
import { Control, Save, State } from "./controls";
import { useApi, query, money } from "@/lib/api";

const moderation = ["pending", "approved", "rejected"];
const orderFilters = {
  status: ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"],
  paymentStatus: ["pending", "unpaid", "paid", "failed", "refunded"],
  from: "date",
  to: "date",
};
function link(url, id, label = "Details") {
  return { href: url + "?id=" + id, action: label };
}
function badge(status) {
  return {
    status,
    tone: ["rejected", "cancelled", "banned", "failed"].includes(status) ? "red" : status === "pending" ? "yellow" : "green",
    width: 100,
  };
}
const records = {
  transactions: {
    title: "Transactions",
    path: "/payments/admin",
    filters: { status: ["paid", "pending", "review", "cancelled", "failed", "expired"] },
    columns: ["Transaction", "Buyer", "Seller", "Amount", "Method", "Status", "Date", "Order"],
    row: (p) => [
      p.transactionId, p.buyer?.name, p.seller?.name, money(p.amount), p.method,
      { status: p.status, tone: p.status === "paid" ? "green" : ["review", "pending"].includes(p.status) ? "yellow" : "red", width: 100 },
      date(p.createdAt), p.orderId ? link("/dashboard/admin/orders/details", p.orderId, "View order") : "—",
    ],
  },
  users: {
    title: "Manage Users",
    path: "/admin/users",
    filters: { role: ["user", "seller"], status: ["active", "banned"] },
    columns: ["Name", "Email", "Role", "Orders", "Status", "Action"],
    row: (u) => [
      u.name,
      u.email,
      u.role,
      u.orderCount,
      badge(u.isBanned ? "banned" : "active"),
      link("/dashboard/admin/users/details", u._id),
    ],
  },
  sellers: {
    title: "Manage Sellers",
    path: "/admin/seller-applications",
    filters: { status: moderation },
    columns: ["Business", "Seller", "Email", "Status", "Action"],
    row: (a) => [
      a.businessName,
      a.seller?.name,
      a.seller?.email,
      badge(a.status),
      link("/dashboard/admin/sellers/review", a._id, "Review"),
    ],
  },
  categories: {
    title: "Manage Categories",
    path: "/categories/admin",
    columns: ["Category", "Description", "Listings", "Status", "Action"],
    create: "/dashboard/admin/categories/edit",
    row: (c) => [
      c.name,
      c.description,
      c.listingCount,
      badge(c.isActive ? "active" : "inactive"),
      link("/dashboard/admin/categories/edit", c._id, "Edit"),
    ],
  },
  listings: {
    title: "Manage Listings",
    path: "/admin/listings",
    filters: { status: [...moderation, "active", "sold"], sort: ["newest", "oldest", "priceAsc", "priceDesc", "views"] },
    columns: ["Title", "Seller", "Price", "Views", "Status", "Action"],
    row: (l) => [
      l.title,
      l.seller?.name,
      money(l.price),
      l.views,
      badge(l.status),
      link("/dashboard/admin/listings/review", l._id, "Review"),
    ],
  },
  mine: {
    title: "My Listings",
    path: "/listings/mine",
    filters: { status: [...moderation, "active", "sold"] },
    columns: ["Title", "Price", "Views", "Status", "Action"],
    create: "/dashboard/seller/listings/create",
    row: (l) => [l.title, money(l.price), l.views, badge(l.status), link("/dashboard/seller/listings/edit", l._id, "Edit")],
  },
  reviews: {
    title: "Manage Reviews",
    path: "/admin/reviews",
    filters: { rating: [1, 2, 3, 4, 5] },
    columns: ["Listing", "Reviewer", "Rating", "Comment", "Action"],
    row: (r, reload) => [
      r.listing?.title,
      r.reviewer?.name,
      r.rating + " ★",
      <details key={r._id}>
        <summary>Read review</summary>
        <p className="whitespace-normal break-words max-h-28 overflow-auto">{r.comment}</p>
      </details>,
      <Change
        key={r._id}
        label="Delete"
        method="DELETE"
        confirmText="Delete this review?"
        path={"/admin/reviews/" + r._id}
        after={reload}
      />,
    ],
  },
  myReviews: {
    title: "My Reviews",
    path: "/reviews/me",
    filters: { rating: [1, 2, 3, 4, 5] },
    columns: ["Listing", "Seller", "Rating", "Comment", "Date"],
    row: (r) => [r.listing?.title, r.seller?.name, r.rating + " ★", r.comment, date(r.createdAt)],
  },
};
function orders(role, kind) {
  const sales = kind === "sales";
  const admin = role === "ADMIN";
  const base = admin ? "admin/orders" : sales ? "seller/sales" : role === "SELLER" ? "seller/purchases" : "user/orders";
  return {
    title:
      kind === "transactions"
        ? "Transactions"
        : admin
          ? "Manage Orders"
          : sales
            ? "My Sales"
            : role === "SELLER"
              ? "My Purchases"
              : "My Orders",
    path: admin ? "/admin/orders" : sales ? "/sales" : "/orders",
    filters: orderFilters,
    columns: ["Order", "Listing", "Amount", "Payment", "Status", "Refund", "Action"],
    row: (o) => [
      o.orderNumber || o._id,
      o.listing?.title,
      money(o.amount),
      badge(o.paymentStatus),
      badge(o.status),
      o.refund?.status || "—",
      link("/dashboard/" + base + "/details", o._id),
    ],
  };
}
function Summary({ rows, role }) {
  const extra = useApi(role === "BUYER" ? "/wishlist" : role === "SELLER" ? "/listings/mine" : "/admin/users");
  const paid = rows.filter((r) => r.paymentStatus === "paid" && r.refund?.status !== "approved");
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - 5 + i, 1));
  const counts = months.map(
    (month) =>
      rows.filter((row) => {
        const d = new Date(row.createdAt);
        return d.getFullYear() === month.getFullYear() && d.getMonth() === month.getMonth();
      }).length,
  );
  const items = ["Delivered", "In progress", "Cancelled or refunded"].map((label, i) => {
    const count = rows.filter((r) => {
      if (["cancelled", "refunded"].includes(r.status) || r.refund?.status === "approved") return i === 2;
      return r.status === "delivered" ? i === 0 : i === 1;
    }).length;
    return { label, value: count, valueX: 348, barWidth: (382 * count) / Math.max(rows.length, 1) };
  });
  return (
    <>
      <MetricRow
        y={86}
        metrics={[
          { title: role === "SELLER" ? "Total sales" : "Total orders", value: rows.length, caption: "All time" },
          {
            title: role === "BUYER" ? "Total spent" : "Paid orders",
            value: money(paid.reduce((sum, r) => sum + Number(r.amount), 0)),
            caption: "Excluding approved refunds",
          },
          {
            title: role === "BUYER" ? "Wishlist" : role === "SELLER" ? "My listings" : "Buyers",
            value: extra.data?.total ?? extra.data?.length ?? "—",
            caption: extra.error || "Current total",
          },
        ]}
      />
      <DashboardCharts
        y={236}
        title="Orders over time"
        months={months.map((m) => m.toLocaleString("en", { month: "short" }))}
        heights={counts.map((n) => (135 * n) / Math.max(...counts, 1))}
        breakdown="Order status"
        items={items}
      />
    </>
  );
}

function MobileRecords({ kind, config, request }) {
  const mine = kind === "mine";
  const sellers = kind === "sellers";
  const rows = request.data || [];
  const sales = useApi(mine ? "/sales" : null);
  const accounts = useApi(sellers ? "/admin/users?role=seller" : null);
  const amount = (mine ? sales.data || [] : rows)
    .filter((o) => o.paymentStatus === "paid" && o.refund?.status !== "approved")
    .reduce((total, o) => total + o.amount, 0);
  const metrics = sellers
    ? [
        { title: "Total sellers", value: accounts.data?.length ?? "—" },
        { title: "Pending applications", value: rows.filter((r) => r.status === "pending").length },
      ]
    : [
        { title: mine ? "Total listings" : "Total orders", value: rows.length },
        { title: mine ? "Sales revenue" : "Total spent", value: mine && !sales.data ? "—" : money(amount) },
      ];
  const items = rows.map((row) => ({
    title: sellers ? row.businessName : mine ? row.title : row.orderNumber + " · " + (row.listing?.title || ""),
    description: sellers
      ? row.seller?.name
      : mine
        ? money(row.price) + " · " + row.views + " views"
        : money(row.amount) + " · " + row.paymentStatus,
    status: row.status,
    pending: row.status === "pending",
    width: 95,
    href: config.row(row).at(-1).href,
  }));
  return (
    <MobileDashboard
      role={mine ? "Seller" : sellers ? "Admin" : "Buyer"}
      roleWidth={58}
      title={config.title}
      metrics={request.data ? metrics : []}
      items={items}
      message={!rows.length && (request.error || (request.data ? "No results found." : "Loading…"))}
    />
  );
}
export default function Records({ role, kind }) {
  const overview = kind === "overview";
  const config = records[kind] || orders(role, overview && role === "SELLER" ? "sales" : kind);
  const params = useSearchParams();
  const filters = Object.entries(config.filters || {});
  const values = {};
  if (!overview) for (const key of ["search", ...Object.keys(config.filters || {})]) values[key] = params.get(key);
  const request = useApi(config.path + "?" + query(values));
  const rows = overview ? request.data?.slice(0, 5) : request.data;
  const width = 1078 / config.columns.length;
  const y = overview ? 548 : 154;
  return (
    <ScreenGroup>
      <Workspace
        role={role}
        active={overview ? "Overview" : config.title}
        description={overview ? "Welcome back. Here's what's happening with your account." : ""}
        height={Math.max(1100, y + 310 + (rows?.length || 0) * 68)}
      >
        {overview ? (
          request.data && <Summary role={role} rows={request.data} />
        ) : (
          <Box y={86} width={1120}>
            <form className="flex gap-3 items-center">
              <div className="grow">
                <Control name="search" placeholder="Search…" defaultValue={values.search || ""} />
              </div>
              {filters.map(([key, options]) => (
                <Control
                  key={key}
                  name={key}
                  title={key}
                  type={options === "date" ? "date" : undefined}
                  options={options === "date" ? undefined : options}
                  empty={key === "role" ? "Buyers" : "All " + key}
                  defaultValue={values[key] || ""}
                />
              ))}
              <Save>Apply</Save>
              {((kind === "orders" && role === "BUYER") || kind === "purchases") && (
                <a className="font-semibold" href="/payment/history">Payment history</a>
              )}
              {config.create && (
                <a href={config.create} className="font-semibold">
                  + Create
                </a>
              )}
            </form>
          </Box>
        )}
        {rows?.length ? (
          <DashboardTable
            title={overview ? "Recent orders" : config.title}
            columns={config.columns}
            widths={config.columns.map(() => width)}
            rows={rows.map((row) => config.row(row, request.reload))}
            y={y}
          />
        ) : (
          <Box y={y} width={1120}>
            <State request={request} />
          </Box>
        )}
      </Workspace>
      {(kind === "mine" || kind === "sellers" || (kind === "orders" && role === "BUYER")) && (
        <MobileRecords kind={kind} config={config} request={request} />
      )}
    </ScreenGroup>
  );
}

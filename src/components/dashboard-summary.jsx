"use client";

import { useState } from "react";
import { money, useApi } from "@/lib/api";
import { DashboardSidebar, menus } from "./dashboard-layout";
import { AccountMenu } from "./account-menu";

export const dashboardPath = { BUYER: "/dashboard/user", SELLER: "/dashboard/seller", ADMIN: "/dashboard/admin" };
const orderPath = { BUYER: "/dashboard/user/orders", SELLER: "/dashboard/seller/sales", ADMIN: "/dashboard/admin/orders" };
const panel = "min-w-0 rounded-xl border border-[#dfe7de] bg-white p-5";
const heading = "text-xl font-bold tracking-tight";
const shortMonth = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function Metrics({ role, data }) {
  const metrics = [
    [role === "SELLER" ? "Orders received" : "Total orders", data.totalOrders],
    role === "BUYER" ? ["Total spent", money(data.totalSpent)] : ["Total revenue", money(data.totalRevenue)],
    role === "BUYER" ? ["Wishlist", data.wishlistCount] : ["Total listings", data.totalListings],
  ];
  if (role !== "BUYER") metrics.push(["Pending shipments", data.pendingShipments]);
  if (role === "ADMIN") metrics.push(
    ["Total users", data.totalUsers], ["Buyers", data.totalBuyers],
    ["Sellers", data.totalSellers], ["Pending applications", data.pendingApplications],
  );
  return (
    <dl className={"grid gap-3 sm:gap-4 " + (role === "BUYER" ? "sm:grid-cols-3" : "grid-cols-2 xl:grid-cols-4")}>
      {metrics.map(([label, value]) => (
        <div className={panel} key={label}>
          <dt className="text-sm font-medium text-[#52675c]">{label}</dt>
          <dd className="mt-2 text-2xl font-bold tracking-tight tabular-nums wrap-anywhere xl:text-3xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Trends({ role, monthly }) {
  const [field, setField] = useState("orders");
  const options = role === "BUYER"
    ? { orders: "Orders", spent: "Spending" }
    : { orders: "Orders", revenue: "Revenue", listings: "Listings" };
  if (role === "ADMIN") options.approvals = "Seller approvals";
  const currency = field === "spent" || field === "revenue";
  // Scale bar heights only. MongoDB supplies every monthly total, including zeroes.
  const scale = Math.max(1, ...monthly.map(point => point[field]));
  return (
    <section className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={heading}>Monthly trends</h2>
        <select aria-label="Chart metric" value={field} onChange={event => setField(event.target.value)}
          className="rounded-lg border border-[#cad9cd] bg-white px-3 py-2 text-sm font-semibold text-[#14533f]">
          {Object.entries(options).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>
      <p className="mt-1 text-sm text-[#52675c]">Last six months · Bangladesh time{currency && " · BDT"}</p>
      <ol className="mt-5 grid grid-cols-6 gap-1 text-center sm:gap-3">
        {monthly.map(({ month, [field]: value }, index) => {
          const label = shortMonth.format(new Date(month + "-01T00:00:00Z"));
          const full = month + " · " + (currency ? money(value) : value);
          return (
            <li key={month} title={full} aria-label={full} className="min-w-0 text-xs">
              <div className="flex h-36 flex-col justify-end gap-1">
                <span className="font-bold text-[#14533f]">{compact.format(value)}</span>
                <div style={{ height: (value / scale) * 115 }}
                  className={"rounded-t-md " + (index === monthly.length - 1 ? "bg-[#14533f]" : "bg-[#b8dba0]")} />
              </div>
              <span className="block border-t pt-2 text-[#52675c]">{label}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Breakdown({ title, rows, total }) {
  return (
    <section className={panel}>
      <h2 className={heading}>{title}</h2>
      {!rows.length && <p className="mt-4 text-sm text-[#52675c]">No listings yet.</p>}
      {rows.map(([label, value], index) => (
        <div key={index} className="mt-3">
          <div className="flex justify-between gap-3 text-sm">
            <span className="truncate" title={label}>{label}</span>
            <strong className="text-[#14533f]">{value}</strong>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#eef3ec]">
            <div className="h-full rounded-full bg-[#14533f]" style={{ width: total ? (100 * value) / total + "%" : 0 }} />
          </div>
        </div>
      ))}
    </section>
  );
}

function RecentOrders({ orders, role }) {
  const path = orderPath[role];
  return (
    <section className={panel}>
      <div className="flex items-center justify-between gap-2">
        <h2 className={heading}>Recent orders</h2>
        <a className="text-sm font-bold text-[#14533f] hover:underline" href={path}>View all →</a>
      </div>
      {!orders.length && <p className="mt-4 text-sm text-[#52675c]">No orders yet.</p>}
      <div className="divide-y divide-[#e5ece4]">
        {orders.map(order => (
          <a key={order._id} href={path + "/details?id=" + order._id}
            className="flex items-center justify-between gap-3 py-3 text-sm hover:text-[#14533f]">
            <div className="min-w-0">
              <strong className="block truncate">{order.listing?.title || "Archived listing"}</strong>
              <span className="block truncate text-xs text-[#52675c]">{order.orderNumber || order._id}</span>
            </div>
            <div className="shrink-0 text-right">
              <strong>{money(order.amount)}</strong>
              <p className="text-xs capitalize text-[#52675c]">
                {order.status} · {order.refund?.status === "approved" ? "Refund approved" : order.paymentStatus}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Report({ role, data }) {
  const { orderStatus, listingStatus, popularCategories } = data;
  return (
    <>
      <Metrics role={role} data={data} />
      <div className="grid gap-4 md:grid-cols-[1.55fr_1fr]">
        <Trends role={role} monthly={data.monthly} />
        <Breakdown title="Order status" total={data.totalOrders} rows={[
          ["Delivered", orderStatus.delivered], ["In progress", orderStatus.inProgress],
          ["Cancelled or refunded", orderStatus.cancelledOrRefunded],
        ]} />
      </div>
      {listingStatus && (
        <div className="grid gap-4 md:grid-cols-2">
          <Breakdown title="Listing status" total={data.totalListings} rows={[
            ["Active", listingStatus.active], ["Pending", listingStatus.pending],
            ["Sold", listingStatus.sold], ["Rejected", listingStatus.rejected],
          ]} />
          <Breakdown title="Popular categories" total={data.totalListings}
            rows={popularCategories.map(item => [item.name || "Uncategorized", item.count])} />
        </div>
      )}
      <div className={"grid gap-4 " + (role === "BUYER" ? "md:grid-cols-2" : "")}>
        <RecentOrders role={role} orders={data.recentOrders} />
        {role === "BUYER" && (
          <section className={panel}>
            <div className="flex items-center justify-between gap-2">
              <h2 className={heading}>Recent reviews</h2>
              <a href="/dashboard/user/reviews" className="text-sm font-bold text-[#14533f] hover:underline">View all →</a>
            </div>
            {!data.recentReviews.length && <p className="mt-4 text-sm text-[#52675c]">No reviews yet.</p>}
            {data.recentReviews.map(review => (
              <div key={review._id} className="mt-3 text-sm">
                <div className="flex justify-between gap-2">
                  <strong className="truncate">{review.listing?.title || review.seller?.name}</strong>
                  <span className="shrink-0 font-bold text-[#14533f]">{review.rating} ★</span>
                </div>
                <p className="truncate text-[#52675c]">{review.comment}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </>
  );
}

export default function DashboardSummary({ role }) {
  const { data, error, reload } = useApi(dashboardPath[role]);
  const title = { BUYER: "Buyer", SELLER: "Seller", ADMIN: "Admin" }[role];
  return (
    <div className="mx-auto grid min-h-screen max-w-[1440px] text-[#102d25] lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="screen hidden min-h-[810px] w-full self-stretch lg:block" style={{ zoom: 1, margin: 0 }}>
        <DashboardSidebar role={role} active="Overview" height="100%" />
      </aside>
      <div className="min-w-0">
        <header className="flex h-[76px] items-center justify-between border-b bg-white px-4 sm:px-8">
          <span className="text-sm text-[#52675c]">{title} / Overview</span>
          <AccountMenu dashboard />
        </header>
        <nav aria-label="Dashboard" className="flex gap-4 overflow-x-auto bg-[#102d25] px-4 py-3 text-sm whitespace-nowrap text-white lg:hidden">
          {menus[role].map(item => <a key={item.href} href={item.href}>{item.title}</a>)}
        </nav>
        <main className="grid min-w-0 grid-cols-1 gap-5 p-4 sm:p-8">
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          {error ? (
            <div role="alert" className={panel}>
              <p>{error}</p>
              <button onClick={reload} className="mt-2 font-bold underline">Try again</button>
            </div>
          ) : data ? <Report role={role} data={data} /> : (
            <p role="status" className={panel + " animate-pulse"}>Loading dashboard…</p>
          )}
        </main>
      </div>
    </div>
  );
}

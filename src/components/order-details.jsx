"use client";
import { useSearchParams } from "next/navigation";
import { api, useApi, money } from "@/lib/api";
import { Control, State } from "./controls";
import { Workspace, Panel, Submit, Change, Facts, date } from "./workspace";

function BuyerActions({ item, path, reload }) {
  const reviewable = item.status === "delivered" && !item.review;
  return (
    <>
      {item.status === "shipped" && (
        <Change
          label="Confirm delivery"
          confirmText="Have you received this order?"
          path={path + "/delivered"}
          after={reload}
        />
      )}
      {reviewable && (
        <Submit
          label="Submit review"
          save={async (values) => {
            await api("/reviews", "POST", { ...values, orderId: item._id, rating: Number(values.rating) });
            reload();
          }}
        >
          <Control name="rating" label="Rating" options={[5, 4, 3, 2, 1]} empty="Select stars" required />
          <Control type="textarea" name="comment" label="Your review" maxLength={2000} required />
        </Submit>
      )}
      {!item.refund?.status && ["confirmed", "shipped", "delivered"].includes(item.status) && (
        <Submit
          label="Request refund"
          save={async (values) => {
            await api(path + "/refund", "POST", values);
            reload();
          }}
        >
          <Control name="reason" label="Refund reason" maxLength={1000} required />
        </Submit>
      )}
    </>
  );
}
export default function OrderDetails({ role, sales = false }) {
  const id = useSearchParams().get("id");
  const admin = role === "ADMIN";
  const path = (admin ? "/admin/orders/" : sales ? "/sales/" : "/orders/") + encodeURIComponent(id);
  const request = useApi(id ? path : null);
  const { data: item, reload } = request;
  const active = admin ? "Manage Orders" : sales ? "My Sales" : role === "SELLER" ? "My Purchases" : "My Orders";
  return (
    <Workspace role={role} active={active} title="Order details">
      <Panel>
        {!id ? (
          "Choose an order first."
        ) : !item ? (
          <State request={request} />
        ) : (
          <>
            <Facts
              values={{
                Order: item.orderNumber || item._id,
                Listing: item.listing?.title,
                Buyer: item.buyer?.name,
                Seller: item.seller?.name,
                Amount: money(item.amount),
                Status: item.status,
                Payment: item.paymentStatus,
                Transaction: item.transactionId,
                Date: date(item.createdAt),
                Address:
                  typeof item.shippingAddress === "object"
                    ? Object.values(item.shippingAddress || {}).join(", ")
                    : item.shippingAddress,
                Tracking: item.trackingReference,
                Refund: item.refund?.status,
                Reason: item.refund?.reason,
                Resolution: item.refund?.resolutionNote,
              }}
            />
            {item.timeline?.map((event, i) => (
              <p key={i}>
                {date(event.at)} · {event.status}
              </p>
            ))}
            {admin && item.refund?.status === "pending" && (
              <Submit
                label="Resolve refund"
                save={async (values) => {
                  await api(path + "/refund", "PATCH", values);
                  reload();
                }}
              >
                <Control name="status" label="Refund decision" options={["approved", "declined"]} empty="Select" required />
                <Control name="resolutionNote" label="Resolution note" required maxLength={1000} />
              </Submit>
            )}
            {item.paymentStatus === "paid" && item.refund?.status !== "approved" && (
              <>
                {sales && item.status === "confirmed" && (
                  <Submit
                    label="Mark shipped"
                    save={async (values) => {
                      await api(path + "/status", "PATCH", { status: "shipped", ...values });
                      reload();
                    }}
                  >
                    <Control name="trackingReference" label="Tracking reference" />
                  </Submit>
                )}
                {sales && item.status === "shipped" && (
                  <Change path={path + "/status"} label="Mark delivered" body={{ status: "delivered" }} after={reload} />
                )}
                {!admin && !sales && <BuyerActions item={item} path={path} reload={reload} />}
              </>
            )}
          </>
        )}
      </Panel>
    </Workspace>
  );
}

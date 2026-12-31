"use client";
import { useSearchParams } from "next/navigation";
import { api, useApi, money } from "@/lib/api";
import { Control } from "./controls";
import { Workspace, Panel, Submit, Change, Facts, date } from "./workspace";

export default function AdminDetails({ seller = false }) {
  const id = useSearchParams().get("id");
  const path = (seller ? "/admin/seller-applications/" : "/admin/users/") + encodeURIComponent(id);
  const { data: item, error, reload } = useApi(id ? path : null);
  async function download() {
    const blob = await api(path + "/document");
    const link = document.createElement("a");
    link.download = "application-" + id + "." + ({ "image/png": "png", "application/pdf": "pdf" }[blob.type] || "jpg");
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }
  return (
    <Workspace
      role="ADMIN"
      active={seller ? "Manage Sellers" : "Manage Users"}
      title={seller ? "Review application" : "User details"}
    >
      <Panel>
        {!item ? (
          <p>{error || (id ? "Loading…" : "Select a record first.")}</p>
        ) : seller ? (
          <>
            <Facts
              values={{
                Name: item.seller?.name,
                Email: item.seller?.email,
                Business: item.businessName,
                Description: item.businessDescription,
                Status: item.status,
                Note: item.reviewNote,
                Reason: item.rejectionReason,
              }}
            />
            <Submit label="Download document" save={download} />
            {item.status === "pending" && (
              <Submit
                label="Submit decision"
                save={async (values) => {
                  await api(path, "PATCH", values);
                  reload();
                }}
              >
                <Control
                  name="status"
                  label="Decision"
                  options={["approved", "rejected"]}
                  empty="Choose a decision"
                  required
                />
                <Control name="reviewNote" label="Review note" maxLength={1000} />
                <Control name="rejectionReason" label="Reason if rejected" maxLength={1000} />
              </Submit>
            )}
          </>
        ) : (
          <>
            <Facts
              values={{
                Name: item.name,
                Email: item.email,
                Role: item.role,
                Status: item.isBanned ? "Banned" : "Active",
                Joined: date(item.createdAt),
                Orders: item.orderCount,
              }}
            />
            <Change
              path={path + "/ban"}
              body={{ isBanned: !item.isBanned }}
              label={item.isBanned ? "Unban" : "Ban user"}
              after={reload}
              confirmText="Change account access?"
            />
            {item.role === "user" && !item.isBanned && (
              <Change
                path={path + "/promote"}
                label="Promote to seller"
                confirmText="Approve this user as a seller?"
                after={reload}
              />
            )}
            {item.orders.map((order) => (
              <a key={order._id} href={"/dashboard/admin/orders/details?id=" + order._id}>
                {order.listing?.title} · {money(order.amount)} · {order.status} →
              </a>
            ))}
          </>
        )}
      </Panel>
    </Workspace>
  );
}

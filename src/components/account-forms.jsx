"use client";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api, useApi, uploadPhoto } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Control, State } from "./controls";
import { Workspace, Panel, Submit, Change, Facts } from "./workspace";
import { ListingRow } from "./listing-card";
import { Box } from "./market";

export function Profile({ role }) {
  const request = useApi("/users/me");
  const user = request.data;
  const failed = useSearchParams().get("upload") === "failed";
  const [showImage, setShowImage] = useState(failed);
  async function save(values) {
    if (values.image?.size) values.image = await uploadPhoto(values.image);
    else delete values.image;
    await api("/users/me", "PATCH", values);
    await authClient.getSession({ query: { disableCookieCache: true } });
    if (failed) window.history.replaceState(null, "", window.location.pathname);
    location.reload();
  }
  return (
    <Workspace
      role={role}
      active="Profile Settings"
      title="Profile settings"
      description="Manage your personal and contact information."
    >
      <Panel>
        {user ? (
          <Submit label="Save changes" save={save}>
            {failed && <p role="alert">Account created. The photo upload failed. Select a photo to retry.</p>}
            <div className="flex items-center gap-4">
              <Avatar className="size-16">
                <AvatarImage className="object-cover" src={user.image} />
                <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <button
                type="button"
                className="w-[210px] h-11 bg-[#dfe7de] text-[#14533f] font-semibold rounded-lg text-sm"
                onClick={() => setShowImage(!showImage)}
              >
                Change profile image
              </button>
              {showImage && (
                <Control name="image" type="file" label="Profile photo" accept="image/png,image/jpeg,image/webp" />
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Control name="name" label="Full name" defaultValue={user.name} required maxLength={100} />
              <Control name="email" label="Email address" defaultValue={user.email} disabled />
              <Control name="phone" label="Phone number" defaultValue={user.phone} />
              <Control name="address" label="Address" maxLength={300} defaultValue={user.address} />
            </div>
          </Submit>
        ) : (
          <State request={request} />
        )}
      </Panel>
    </Workspace>
  );
}

export function Application() {
  const request = useApi("/seller-applications/me");
  const item = request.data?.application;
  const approved = request.data?.sellerStatus === "approved";
  const labels = { pending: "Pending", rejected: "Rejected", approved: "Approved" };
  const status = approved ? "Approved" : labels[item?.status] || "Application not submitted";
  return (
    <Workspace role={approved ? "SELLER" : "BUYER"} active="Become a Seller">
      <Panel>
        {!request.data ? (
          <>
            <State request={request} />
            {request.error && <a href="/login">Sign in</a>}
          </>
        ) : (
          <>
            <Facts
              values={{
                Business: item?.businessName,
                Status: status,
                Reason: !approved ? item?.rejectionReason : null,
              }}
            />
            {approved ? (
              <a href="/dashboard/seller">Open seller dashboard →</a>
            ) : (
              (!item || item.status === "rejected") && (
                <Submit
                  label="Submit application"
                  save={async (values) => {
                    await api("/seller-applications", "POST", values);
                    request.reload();
                  }}
                >
                  <Control name="businessName" label="Business name" maxLength={120} required />
                  <Control
                    name="businessDescription"
                    type="textarea"
                    label="Business description"
                    maxLength={2000}
                    required
                  />
                </Submit>
              )
            )}
          </>
        )}
      </Panel>
    </Workspace>
  );
}
export function Wishlist() {
  const request = useApi("/wishlist");
  const items = request.data?.items || [];
  return (
    <Workspace role="BUYER" active="Wishlist" height={Math.max(1100, 250 + Math.ceil(items.length / 3) * 530)}>
      {!items.length && (
        <Box y={86} width={1120}>
          <State request={request} />
        </Box>
      )}
      {items.map((item, i) => (
        <div key={item._id}>
          {i % 3 === 0 && <ListingRow y={86 + (530 * i) / 3} spacing={366} items={items.slice(i, i + 3)} />}
          <Box x={(i % 3) * 366} y={540 + Math.floor(i / 3) * 530} width={310}>
            <Change label="Remove" path={"/wishlist/" + item._id} method="DELETE" after={request.reload} />
          </Box>
        </div>
      ))}
    </Workspace>
  );
}
export function Category() {
  const router = useRouter();
  const id = useSearchParams().get("id");
  const request = useApi(id ? "/categories/admin/" + encodeURIComponent(id) : null);
  const item = request.data;
  function back() {
    router.push("/dashboard/admin/categories");
  }
  async function save(values) {
    if (values.image?.size) values.image = await uploadPhoto(values.image);
    else delete values.image;
    await api(id ? "/categories/" + item._id : "/categories", id ? "PATCH" : "POST", {
      ...values,
      isActive: values.isActive === "Active",
    });
    back();
  }
  return (
    <Workspace role="ADMIN" active="Manage Categories" title={id ? "Edit category" : "Create category"}>
      <Panel>
        {id && !item ? (
          <State request={request} />
        ) : (
          <>
            <Submit label="Save category" save={save}>
              <Control name="name" label="Category name" required maxLength={80} defaultValue={item?.name} />
              <Control
                name="description"
                type="textarea"
                label="Description"
                required
                maxLength={500}
                defaultValue={item?.description}
              />
              <Control
                name="image"
                label={item ? "Replace image (optional)" : "Category image"}
                required={!item}
                type="file"
                accept="image/png,image/jpeg,image/webp"
              />
              <Control
                name="isActive"
                label="Visibility"
                options={["Active", "Inactive"]}
                defaultValue={item?.isActive === false ? "Inactive" : "Active"}
              />
            </Submit>
            {item && (
              <Change
                label="Delete"
                method="DELETE"
                path={"/categories/" + item._id}
                confirmText="Delete this category?"
                after={back}
              />
            )}
          </>
        )}
      </Panel>
    </Workspace>
  );
}

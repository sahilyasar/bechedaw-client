"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api, useApi, money } from "@/lib/api";
import { Control, conditions, State } from "./controls";
import { Workspace, Panel, Submit, Change, Facts } from "./workspace";
import { Photo } from "./market";

function ListingPhoto({ path }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!path.startsWith("/api/")) return;
    let active = true;
    let preview;
    api(path.slice(4))
      .then((blob) => {
        if (!active) return;
        preview = URL.createObjectURL(blob);
        setUrl(preview);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [path]);
  return (
    <div className="relative w-40 h-28 rounded-lg overflow-hidden">
      {url || path.startsWith("https://") ? <Photo src={url || path} alt="Listing photo" /> : <State request={{ error }} />}
    </div>
  );
}
function Editor({ item, back }) {
  const categories = useApi("/categories", false);
  async function save(values, form) {
    if (!values.images.size) form.delete("images");
    await api(item ? "/listings/" + item._id : "/listings", item ? "PATCH" : "POST", form);
    back();
  }
  if (!categories.data) return <State request={categories} />;
  return (
    <Submit label="Submit for review" save={save}>
      <Control name="title" label="Listing title" defaultValue={item?.title} maxLength={150} required />
      <div className="grid grid-cols-2 gap-4">
        <Control
          name="categoryId"
          label="Category"
          options={categories.data}
          empty="Select category"
          required
          defaultValue={item?.categoryId}
        />
        <Control name="condition" label="Condition" options={conditions} defaultValue={item?.condition} />
        <Control name="price" label="Price (৳)" type="number" min=".01" step=".01" defaultValue={item?.price} required />
        <Control name="location" label="Location" defaultValue={item?.location} required maxLength={200} />
      </div>
      <Control
        name="description"
        type="textarea"
        label="Description"
        defaultValue={item?.description}
        required
        maxLength={5000}
      />
      <Control
        name="images"
        label={item ? "Replace all photos (optional)" : "Upload 1–4 photos (up to 5 MB each)"}
        type="file"
        multiple
        required={!item}
        accept="image/jpeg,image/png,image/webp"
      />
    </Submit>
  );
}
function Moderation({ item, reload }) {
  const path = "/admin/listings/" + item._id;
  async function decide(values) {
    await api(path + "/status", "PATCH", { ...values, updatedAt: item.updatedAt });
    reload();
  }
  return (
    <>
      <Facts
        values={{
          Title: item.title,
          Description: item.description,
          Seller: item.seller?.name,
          Category: item.category?.name,
          Condition: item.condition,
          Location: item.location,
          Price: money(item.price),
        }}
      />
      {item.status === "pending" && (
        <Submit save={decide} label="Save decision">
          <Control label="Decision" name="status" options={["approved", "rejected"]} empty="Choose a decision" required />
          <Control name="feedback" label="Feedback" maxLength={1000} />
        </Submit>
      )}
      {["approved", "active"].includes(item.status) && (
        <Change
          path={path + "/featured"}
          label={item.isFeatured ? "Remove feature" : "Feature listing"}
          body={{ isFeatured: !item.isFeatured }}
          after={reload}
        />
      )}
    </>
  );
}
export default function ListingForm({ admin = false, create = false }) {
  const router = useRouter();
  const id = useSearchParams().get("id");
  const request = useApi(!create && id ? (admin ? "/admin/listings/" : "/listings/mine/") + encodeURIComponent(id) : null);
  const item = request.data;
  function back() {
    router.push(admin ? "/dashboard/admin/listings" : "/dashboard/seller/listings");
  }
  return (
    <Workspace
      role={admin ? "ADMIN" : "SELLER"}
      active={admin ? "Manage Listings" : create ? "Create Listing" : "My Listings"}
      title={admin ? "Review listing" : create ? "Create Listing" : "Edit listing"}
    >
      <Panel>
        {!create && !id ? (
          "Choose a listing first."
        ) : !create && !item ? (
          <State request={request} />
        ) : (
          <>
            {item && (
              <>
                <div className="flex gap-4">
                  {item.images.map((path, index) => (
                    <ListingPhoto key={path + index} path={path} />
                  ))}
                </div>
                <Facts values={{ Status: item.status, Feedback: item.feedback }} />
              </>
            )}
            {admin ? <Moderation item={item} reload={request.reload} /> : <Editor item={item} back={back} />}
            {item && (
              <Change
                method="DELETE"
                path={(admin ? "/admin" : "") + "/listings/" + item._id}
                label="Delete listing"
                confirmText="Remove this listing?"
                after={back}
              />
            )}
          </>
        )}
      </Panel>
    </Workspace>
  );
}

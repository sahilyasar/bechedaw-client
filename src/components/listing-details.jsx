"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { api, useApi, useAction, money, imageUrl } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Navbar, MobileNavbar } from "@/components/navbar";
import { ScreenGroup, Screen, Box, Photo } from "@/components/market";
import { Save, State } from "@/components/controls";
import { ListingRow } from "@/components/listing-card";
import { Footer } from "@/components/footer";

export default function Details({ checkout = false }) {
  const router = useRouter();
  const id = useSearchParams().get("id");
  const listing = useApi(id ? "/listings/" + encodeURIComponent(id) : null, false);
  const item = listing.data;
  const { data: session } = authClient.useSession();
  const admin = session?.user.role === "admin";
  const wishlist = useApi(session && !admin ? "/wishlist" : null);
  const saved = wishlist.data?.items.some((row) => row._id === id);
  const action = useAction();
  const [index, setIndex] = useState(0);
  const viewed = useRef(null);
  useEffect(() => {
    if (item && !checkout && viewed.current !== item._id) {
      viewed.current = item._id;
      api("/listings/" + item._id + "/views", "PATCH", undefined, false).catch(() => {});
    }
  }, [item, checkout]);
  function toggle() {
    if (!session) return router.push("/login");
    action.run(async () => {
      await api("/wishlist/" + id, saved ? "DELETE" : "POST");
      wishlist.reload();
    });
  }
  if (!id) return <a href="/listings">Choose a listing</a>;
  if (!item) return <State request={listing} />;
  return (
    <ScreenGroup>
      {[1440, 390].map((width) => {
        const mobile = width === 390;
        return (
          <Screen key={width} width={width} height={mobile ? 1630 : 1725} background="#f6f8f4">
            {mobile ? <MobileNavbar /> : <Navbar active="listings" />}
            <Box x={mobile ? 16 : 64} y={150} width={mobile ? 358 : 1312}>
              <p className="text-sm truncate">
                Home / {item.category?.name} / {item.title}
              </p>
              <Box y={47} width={mobile ? 358 : 650}>
                <div className={"relative rounded-xl overflow-hidden " + (mobile ? "h-[260px]" : "h-[484px]")}>
                  <Photo src={imageUrl(item.images[index] || item.images[0])} alt={item.title} />
                </div>
                <div className="flex gap-3 mt-3">
                  {item.images.map((path, i) => (
                    <button
                      key={path}
                      onClick={() => setIndex(i)}
                      className="relative w-1/4 aspect-[1.5] rounded-lg overflow-hidden"
                    >
                      <Photo src={imageUrl(path)} alt={"Photo " + (i + 1)} />
                    </button>
                  ))}
                </div>
              </Box>
              <Box x={mobile ? 0 : 678} y={mobile ? 400 : 47} width={mobile ? 358 : 634}>
                <div className="grid gap-4 rounded-xl border bg-white p-6 max-h-[605px] overflow-auto break-words">
                  <p>
                    {item.condition} • {item.location}
                  </p>
                  <h1 className="text-3xl font-bold">{item.title}</h1>
                  <strong className="text-[32px] text-[#14533f]">{money(item.price)}</strong>
                  <p className="whitespace-pre-wrap">{item.description}</p>
                  <hr />
                  <div>
                    <strong>{item.seller.businessName || item.seller.name}</strong>
                    <p className="mt-1 text-sm text-[#14533f]">
                      {item.seller.rating == null
                        ? "No reviews yet"
                        : `Seller rating ★ ${item.seller.rating.toFixed(1)} (${item.seller.reviewCount})`}
                    </p>
                    {item.seller.review && (
                      <blockquote className="mt-3 rounded-lg bg-[#f6f8f4] p-3 text-sm leading-5">
                        <strong className="text-[#14533f]">Buyer review · ★ {item.seller.review.rating}/5</strong>
                        <p className="mt-1 line-clamp-3">“{item.seller.review.comment}”</p>
                      </blockquote>
                    )}
                  </div>
                  {checkout ? (
                    <p>Checkout is unavailable. Ordering and payment services are not connected.</p>
                  ) : (
                    <a className="bg-[#14533f] text-center rounded-lg p-3 text-white" href={"/checkout?id=" + id}>
                      Buy now
                    </a>
                  )}
                  {!admin && (
                    <Save light disabled={action.busy || (!!session && !wishlist.data)} onClick={toggle}>
                      {saved ? "Remove from wishlist" : "Add to wishlist"}
                    </Save>
                  )}
                  <p role="status">{action.message || wishlist.error}</p>
                </div>
              </Box>
              <Box y={mobile ? 1030 : 730} width={mobile ? 358 : 1312}>
                <h2 className="text-2xl font-bold">Related listings</h2>
                <ListingRow
                  y={60}
                  layout={mobile ? "mobile" : "desktop"}
                  spacing={mobile ? 185 : 334}
                  items={item.related.slice(0, mobile ? 2 : 4)}
                />
              </Box>
            </Box>
            {!mobile && <Footer />}
          </Screen>
        );
      })}
    </ScreenGroup>
  );
}

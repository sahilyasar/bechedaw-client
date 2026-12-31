"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { api, imageUrl, money, useApi } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Control, Save } from "./controls";

export default function Checkout() {
  const router = useRouter();
  const gateway = useApi("/payments/config", false);
  const id = useSearchParams().get("id");
  const { data: session, isPending } = authClient.useSession();
  const listing = useApi(id ? "/listings/" + encodeURIComponent(id) : null, false);
  const item = listing.data;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!id || listing.error) return <a href="/listings">Listing unavailable. Browse other listings →</a>;
  if (isPending || !item) return <p role="status">Loading checkout…</p>;
  if (!session) return <a href="/login" className="font-bold underline">Sign in to continue to checkout</a>;
  if (session.user.role === "admin" || session.user.id === item.sellerId) {
    return <p>This account cannot purchase this listing. <a href="/listings" className="underline">Browse listings</a></p>;
  }

  async function pay(event) {
    event.preventDefault();
    if (busy) return;
    const shippingAddress = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      const result = await api("/payments/init", "POST", { listingId: item._id, expectedPrice: item.price, shippingAddress });
      if (result.resume) {
        router.push("/payment/processing?id=" + result.transactionId);
        return;
      }
      const url = new URL(result.gatewayUrl);
      if (!["https://sandbox.sslcommerz.com", "https://securepay.sslcommerz.com"].includes(url.origin)) {
        throw Error("Invalid payment link. Please try again.");
      }
      window.location.assign(url.href);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <div className="grid items-start gap-6 md:grid-cols-[1.2fr_1fr]">
        <aside className="grid min-w-0 gap-5 rounded-xl border border-[#dfe7de] bg-white p-5 md:col-start-2">
          <h2 className="text-xl font-bold">Order summary</h2>
          <div className="flex items-center gap-4">
            {item.images[0] && <Image unoptimized width={92} height={92} src={imageUrl(item.images[0])}
              alt="" className="size-20 rounded-lg object-cover" />}
            <div className="min-w-0 wrap-anywhere">
              <strong>{item.title}</strong>
              <p className="mt-1 text-sm text-[#52675c]">Sold by {item.seller.name}</p>
              <p className="text-sm capitalize text-[#52675c]">{item.condition.replace("-", " ")}</p>
            </div>
          </div>
          <div className="flex justify-between border-t pt-4 text-lg font-bold">
            <span>Total</span><span>{money(item.price)}</span>
          </div>
          <p className="text-sm text-[#52675c]">You’ll choose your payment method on SSLCommerz. Never share your PIN or OTP here.</p>
        </aside>
        <form onSubmit={pay} aria-busy={busy}
          className="grid min-w-0 gap-4 rounded-xl border border-[#dfe7de] bg-white p-5 md:col-start-1 md:row-start-1">
          <h2 className="text-xl font-bold">Delivery details</h2>
          <Control name="name" label="Full name" autoComplete="name" defaultValue={session.user.name} required maxLength={50} />
          <Control name="phone" label="Mobile number" type="tel" autoComplete="tel" required placeholder="01700000000"
            pattern="([+]?88)?01[3-9][0-9]{8}" title="Enter a Bangladesh mobile number without spaces" />
          <Control name="address" label="Street address" autoComplete="street-address" required maxLength={200} />
          <div className="grid grid-cols-2 gap-3">
            <Control name="city" label="City" autoComplete="address-level2" required maxLength={50} />
            <Control name="postcode" label="Postcode" autoComplete="postal-code" inputMode="numeric" required pattern="[0-9]{4}" />
          </div>
          {error && <p role="alert" className="text-sm text-[#a42d2d]">{error}</p>}
          {gateway.data?.live === false && <p className="text-sm font-semibold text-amber-800">Sandbox checkout · No real money will be transferred.</p>}
          {(gateway.error || gateway.data?.configured === false) && <p role="alert">Payment service unavailable. Try again later.</p>}
          <Save disabled={busy || !gateway.data?.configured}><LockKeyhole size={16} />{busy ? "Opening checkout…" : "Pay " + money(item.price) + " via SSLCommerz"}</Save>
        </form>
      </div>
    </>
  );
}

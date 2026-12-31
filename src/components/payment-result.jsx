"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock3, CircleAlert } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { api, money } from "@/lib/api";

const states = {
  pending: ["Payment pending", "We’re waiting for confirmation. Check this payment before trying again."],
  review: ["Payment under review", "Please keep your transaction ID. Do not pay again while the payment is reviewed."],
  failed: ["Payment failed", "SSLCommerz could not complete this payment."],
  cancelled: ["Payment cancelled", "The payment was cancelled. You can return to checkout."],
  expired: ["Checkout expired", "Check your account before starting another payment."],
  paid: ["Payment successful", "Your payment is verified and your order is confirmed."],
};

function Receipt({ id, user }) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    let timer;
    async function verify(remaining) {
      try {
        const data = await api("/payments/verify/" + id);
        if (!active) return;
        if (data.transactionId !== id || !Object.hasOwn(states, data.status) ||
            (data.status === "paid" && (!data.orderId || !data.verifiedAt))) throw Error("Unable to verify this receipt.");
        setResult(data);
        if (data.status === "pending" && remaining) timer = setTimeout(() => verify(remaining - 1), 4000);
      } catch (err) {
        if (active) setError(err.message);
      }
    }
    verify(3);
    return () => { active = false; clearTimeout(timer); };
  }, [id, attempt]);

  if (!result && !error) return <p role="status">Verifying your payment…</p>;
  const status = error ? "error" : result.status;
  const paid = status === "paid";
  const [heading, message] = states[status] || ["Payment not verified", error];
  const Icon = paid ? CheckCircle2 : ["pending", "review"].includes(status) ? Clock3 : CircleAlert;
  const orders = user.role === "seller" && user.sellerStatus === "approved" ? "/dashboard/seller/purchases" : "/dashboard/user/orders";
  const primary = "block rounded-lg bg-[#14533f] px-5 py-3 text-center font-bold text-white";
  const fields = result && {
    Listing: result.title, Amount: money(result.amount), Transaction: id,
    ...(paid && { "Order ID": result.orderId, Method: result.method, Verified: new Date(result.verifiedAt).toLocaleString("en-BD") }),
  };

  return (
    <article className="mx-auto grid max-w-xl gap-5 rounded-xl border border-[#dfe7de] bg-white p-5 sm:p-8">
      <div role="status" className="text-center">
        <Icon size={48} className={"mx-auto mb-4 " + (paid ? "text-[#14533f]" : "text-amber-700")} />
        {result?.live === false && <strong className="text-sm text-amber-800">Sandbox · No real money transferred</strong>}
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{heading}</h1>
        <p className="mt-2 text-[#52675c]">{message}</p>
      </div>
      {result && <dl className="divide-y rounded-lg bg-[#f6f8f4] px-4">
        {Object.entries(fields).map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="shrink-0 text-[#52675c]">{label}</dt>
            <dd className="text-right font-semibold wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>}
      {paid && <a className={primary} href={orders + "/details?id=" + result.orderId}>View order</a>}
      {status === "pending" && result.gatewayUrl && <a className={primary} href={result.gatewayUrl}>Resume payment</a>}
      {["failed", "cancelled", "expired"].includes(status) &&
        <a className={primary} href={"/checkout?id=" + result.listingId}>Return to checkout</a>}
      {["pending", "error", "review"].includes(status) && <button className={primary} onClick={() => {
        setError(""); setResult(null); setAttempt(value => value + 1);
      }}>Check status again</button>}
      <a className="text-center font-bold text-[#14533f]" href="/listings">Continue shopping →</a>
    </article>
  );
}

export default function PaymentResult() {
  const id = useSearchParams().get("id");
  const { data: session, isPending } = authClient.useSession();
  if (!/^BD[a-f0-9]{24}$/.test(id || "")) return <p>Invalid payment reference. <a href="/listings">Browse listings</a></p>;
  if (isPending) return <p role="status">Checking your account…</p>;
  if (!session) return <a href="/login" className="font-bold underline">Sign in with your purchase account to verify payment</a>;
  return <Receipt key={session.user.id + id} id={id} user={session.user} />;
}

"use client";

import PaymentLayout from "@/components/payment-layout";
import { money, useApi } from "@/lib/api";

export default function History() {
  const { data, error } = useApi("/payments/me");
  return (
    <PaymentLayout>
      <h1 className="mb-6 text-3xl font-bold">Payment history</h1>
      {!data?.length && <p role="status">{error || (data ? "No payments yet." : "Loading payments…")}</p>}
      <div className="grid gap-3">
        {data?.map(item => (
          <a key={item._id} href={"/payment/processing?id=" + item.transactionId}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-5 hover:border-[#14533f]">
            <div className="min-w-0 wrap-anywhere">
              <strong>{item.title}</strong>
              <p className="text-sm text-[#52675c]">{item.transactionId} · {new Date(item.createdAt).toLocaleDateString("en-BD")}</p>
            </div>
            <span className="font-bold">{money(item.amount)}</span>
            <span className="rounded-full bg-[#e8f1e8] px-3 py-1 text-sm capitalize text-[#14533f]">
              {!item.live && "Sandbox · "}{item.status} →
            </span>
          </a>
        ))}
      </div>
    </PaymentLayout>
  );
}

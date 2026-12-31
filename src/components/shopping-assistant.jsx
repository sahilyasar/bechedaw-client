"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUp, LoaderCircle, RotateCcw, Sparkles } from "lucide-react";
import { api, imageUrl, money, useApi } from "@/lib/api";

const prompts = [
  "Find a used iPhone under ৳30,000 in Dhaka",
  "What does refurbished mean?",
  "How do I become a seller?",
];

function Product({ item }) {
  return (
    <a
      href={"/listings/details?id=" + item._id}
      className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dfe7de] bg-white p-3 hover:border-[#14533f]"
    >
      {item.images?.[0] && (
        <Image unoptimized src={imageUrl(item.images[0])} width={72} height={72} alt=""
          className="size-16 shrink-0 rounded-lg bg-[#f6f8f4] object-cover sm:size-[72px]" />
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <strong className="truncate text-sm">{item.title}</strong>
        <span className="font-bold text-[#14533f]">{money(item.price)}</span>
        <span className="truncate text-xs text-[#52675c]">
          <span className="capitalize">{item.condition?.replace("-", " ")}</span> · {item.location}
        </span>
      </span>
      <ArrowRight size={16} aria-hidden className="shrink-0" />
    </a>
  );
}

function Latest() {
  const { data, error, reload } = useApi("/listings/latest?limit=4", false);
  return (
    <aside className="min-w-0">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Latest listings</h2>
        <a href="/listings" className="text-sm font-bold text-[#14533f] hover:underline">Browse all →</a>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {error ? (
          <button onClick={reload} className="text-left underline">Retry loading listings</button>
        ) : !data ? (
          <p role="status">Loading listings…</p>
        ) : data.items.length ? (
          data.items.map(item => <Product key={item._id} item={item} />)
        ) : <p>No listings yet.</p>}
      </div>
    </aside>
  );
}

export default function ShoppingAssistant() {
  const [turns, setTurns] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const log = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    const panel = log.current;
    panel.scrollTop = panel.scrollHeight;
  }, [turns, error, busy]);

  async function send(text, retry = false) {
    const message = text.trim();
    if (busy || !message) return;
    const previous = turns.filter(turn => turn.reply);
    const history = previous.slice(-4).map(turn => turn.message);
    setTurns([...previous, { message }]);
    setBusy(true);
    setError("");
    if (!retry) setDraft("");
    input.current.focus();
    try {
      const result = await api("/assistant", "POST", { message, history }, false);
      if (!result?.reply || !Array.isArray(result.items)) throw Error();
      setTurns([...previous, { message, reply: result.reply, items: result.items }]);
    } catch (err) {
      setError(err.message.includes("minute") ? "Please wait a minute before trying again." :
        "Chat is temporarily unavailable. Try again or browse the latest listings.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-5 grid gap-7 lg:mt-7 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)] lg:gap-9">
      <section aria-label="Shopping conversation"
        className="flex h-[clamp(430px,calc(100dvh-265px),720px)] min-w-0 flex-col rounded-xl border border-[#dfe7de] bg-white">
        <div className="flex items-center gap-3 border-b border-[#e5ece4] px-4 py-3 sm:px-6">
          <span className="grid size-9 place-items-center rounded-full bg-[#e8f1e8] text-[#14533f]"><Sparkles size={18} /></span>
          <h2 className="font-bold">Shopping chat</h2>
          <button disabled={busy || !turns.length} onClick={() => {
            setDraft(""); setTurns([]); setError(""); input.current.focus();
          }} className="ml-auto flex items-center gap-1.5 text-sm font-semibold text-[#14533f] disabled:opacity-50">
            <RotateCcw size={15} /> New chat
          </button>
        </div>
        <div ref={log} role="log" aria-label="Messages" tabIndex={0}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 text-sm leading-relaxed wrap-anywhere sm:p-6 sm:text-base">
          {!turns.length && (
            <>
              <div className="max-w-lg rounded-2xl rounded-tl-sm bg-[#f0f5ef] px-4 py-3">
                <p className="font-bold">What are you looking for?</p>
                <p>Tell me the item, your budget and your city. You can write in English, বাংলা or Banglish.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {prompts.map(text => (
                  <button key={text} onClick={() => send(text)}
                    className="rounded-2xl border border-[#cdded2] px-3 py-2 text-left text-sm font-medium text-[#14533f] hover:bg-[#e8f1e8]">
                    {text}
                  </button>
                ))}
              </div>
            </>
          )}
          {turns.map(({ message, reply, items }, i) => (
            <div key={i} className="space-y-3">
              <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-sm bg-[#14533f] px-4 py-3 text-white">{message}</p>
              {reply && <p className="w-fit max-w-[94%] rounded-2xl rounded-tl-sm bg-[#f0f5ef] px-4 py-3">{reply}</p>}
              {!!items?.length && <div className="grid gap-2 sm:grid-cols-2">
                {items.map(item => <Product key={item._id} item={item} />)}
              </div>}
            </div>
          ))}
          {busy && <p className="flex items-center gap-2 text-[#14533f]">
            <LoaderCircle className="animate-spin" size={18} /> Thinking…
          </p>}
          {error && <div role="alert" className="text-sm text-[#91332c]">
            <p>{error}</p>
            <button className="mr-4 inline-block py-2 font-semibold underline" onClick={() => send(turns.at(-1).message, true)}>Retry</button>
            <a className="inline-block py-2 underline" href="/listings">Browse listings</a>
          </div>}
        </div>
        <form onSubmit={event => { event.preventDefault(); send(draft); }} className="border-t border-[#e5ece4] p-3 sm:p-5">
          <div className="flex gap-2 rounded-xl border border-[#cad9cd] p-1.5 focus-within:ring-2 focus-within:ring-[#14533f]">
            <input ref={input} value={draft} onChange={event => setDraft(event.target.value)} maxLength={500}
              aria-label="Message Bechedaw Assistant" placeholder="Ask about a product or selling…"
              className="min-w-0 flex-1 px-2 outline-none placeholder:text-[#66786d]" />
            <button type="submit" aria-label="Send message" disabled={busy || !draft.trim()}
              className="grid size-10 place-items-center rounded-lg bg-[#14533f] text-white disabled:opacity-50">
              <ArrowUp size={21} />
            </button>
          </div>
        </form>
      </section>
      <Latest />
    </div>
  );
}

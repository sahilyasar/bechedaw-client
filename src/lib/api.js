"use client";
import { useState, useEffect } from "react";
import { authClient } from "./auth-client";
export const origin = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
export function query(values) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) if (value !== "" && value != null) params.set(key, value);
  return params.toString();
}
export async function api(path, method = "GET", body, secure = true) {
  const headers = {};
  if (secure) {
    const { data } = await authClient.token();
    if (!data?.token) throw Error("Please sign in to continue.");
    headers.Authorization = "Bearer " + data.token;
  }
  if (body && !(body instanceof FormData) && !(body instanceof Blob)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const response = await fetch(origin + "/api" + path, { method, headers, body, cache: "no-store" });
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw Error(error?.message || "Request failed (" + response.status + ")");
  }
  if (response.status === 204) return null;
  if (response.headers.get("content-type")?.includes("json")) return response.json();
  return response.blob();
}
export function useApi(path, secure = true) {
  const [result, setResult] = useState({});
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (!path) return;
    let active = true;
    api(path, "GET", undefined, secure)
      .then((data) => {
        if (active) setResult({ path, data });
      })
      .catch((error) => {
        if (active) setResult({ path, error: error.message });
      });
    return () => {
      active = false;
    };
  }, [path, secure, version]);
  return { ...(path === result.path ? result : {}), reload: () => setVersion((v) => v + 1) };
}
export const money = (value) => "৳ " + Number(value).toLocaleString("en-US");
export function useAction() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function run(task) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      await task();
      setMessage("Saved successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }
  return { message, busy, run };
}

export function imageUrl(path) {
  return path.startsWith("https://") ? path : origin + path;
}

export async function uploadPhoto(file) {
  if (!file?.size || file.size > 5 * 1024 * 1024) throw Error("Choose a photo up to 5 MB.");
  const result = await api("/images", "POST", file);
  return result.url;
}

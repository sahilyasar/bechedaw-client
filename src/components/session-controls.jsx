"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function Logout({ style }) {
  const router = useRouter();
  const [error, setError] = useState(false);
  async function logout() {
    try {
      const result = await authClient.signOut();
      if (result.error) {
        setError(true);
        return;
      }
      router.replace("/login");
      router.refresh();
    } catch {
      setError(true);
    }
  }
  return (
    <>
      <button type="button" className="absolute cursor-pointer text-left" style={style} onClick={logout}>
        Logout
      </button>
      {error && (
        <div role="alert" className="auth-feedback">
          Logout failed. Please try again.
        </div>
      )}
    </>
  );
}

export function AccountName({ initials = false }) {
  const { data } = authClient.useSession();
  const name = data?.user.name || "";
  if (initials)
    return name
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  return <span className="inline-block max-w-[185px] truncate align-top">{name}</span>;
}

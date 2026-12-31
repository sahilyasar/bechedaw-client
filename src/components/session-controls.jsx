"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function useLogout() {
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
  return { logout, error };
}
export function Logout({ style }) {
  const { logout, error } = useLogout();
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

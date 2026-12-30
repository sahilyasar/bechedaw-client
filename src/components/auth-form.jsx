"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { dashboardFor } from "@/lib/dashboard";
import { Suspense, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { registrationError } from "@/lib/registration";

function GoogleError() {
  const params = useSearchParams();
  if (!params.has("error")) return null;
  return (
    <div className="auth-feedback" role="alert">
      Google sign-in was cancelled or failed. Please try again.
    </div>
  );
}

export function AuthForm({ register = false, seller = false, children }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const google = event.nativeEvent.submitter?.value === "google";
    const fields = new FormData(event.currentTarget);
    const accountType = seller ? "seller" : "buyer";
    const email = fields.get("email").trim();
    const password = fields.get("password");
    setBusy(true);
    setMessage("");

    try {
      if (google) {
        const result = await authClient.signIn.social({
          provider: "google",
          callbackURL: "/dashboard",
          errorCallbackURL: window.location.pathname + "?error=google",
          additionalData: { accountType },
        });
        if (result.error) setMessage("Google sign-in could not start. Please try again.");
        return;
      }

      let result;
      if (register) {
        const name = fields.get("name").trim();
        const image = fields.get("image").trim();
        const error = registrationError({ name, image, password });
        if (error) {
          setMessage(error);
          return;
        }
        result = await authClient.signUp.email({ email, password, name, image, accountType });
      } else {
        result = await authClient.signIn.email({ email, password, rememberMe: fields.has("remember") });
      }

      if (result.error) {
        setMessage(result.error.message || "Unable to sign in. Please try again.");
        return;
      }
      router.replace(dashboardFor(result.data.user));
      router.refresh();
    } catch {
      setMessage("Unable to reach the sign-in service. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" onSubmit={submit} aria-busy={busy}>
      {children}
      {!message && !busy && (
        <Suspense fallback={null}>
          <GoogleError />
        </Suspense>
      )}
      {(message || busy) && (
        <div className="auth-feedback" role={message ? "alert" : "status"}>
          {message || "Please wait…"}
        </div>
      )}
    </form>
  );
}

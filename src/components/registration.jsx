import Link from "next/link";
import { AuthForm } from "./auth-form";
import { AuthActions, AuthField } from "./auth/auth-fields";
import { CheckCircle2, Circle } from "lucide-react";

function RoleChoice({ selected, title, description, href }) {
  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={
        "rounded-xl border p-3 text-[#14533f] " +
        (selected ? "border-[#14533f] bg-[#e8f1e8]" : "border-[#d3dfd6] bg-white hover:border-[#14533f]")
      }
    >
      <span className="flex items-center gap-2 text-sm font-bold">
        {selected ? <CheckCircle2 size={16} /> : <Circle size={16} />} I want to {title}
      </span>
      <span className="mt-1 hidden text-xs text-[#52675c] sm:block">{description}</span>
    </Link>
  );
}

export function Registration({ seller = false }) {
  return (
    <AuthForm register seller={seller}>
      <div className="grid grid-cols-2 gap-3">
        <RoleChoice selected={!seller} title="Buy" description="Discover and purchase goods." href="/register" />
        <RoleChoice selected={seller} title="Sell" description="Apply for seller approval." href="/register/seller" />
      </div>
      <AuthField name="name" label="Full name" autoComplete="name" placeholder="Enter your name" />
      <AuthField name="email" label="Email address" autoComplete="email" placeholder="you@example.com" type="email" />
      <AuthField name="profilePhoto" label="Profile photo (optional)" type="file" accept="image/png,image/jpeg,image/webp" />
      <div>
        <AuthField
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your password"
          aria-describedby="password-help"
        />
        <p id="password-help" className="mt-2 text-[13px] text-[#52675c]">
          Use at least 6 characters, one uppercase and one lowercase letter.
        </p>
      </div>
      {seller && (
        <p className="rounded-lg bg-[#fff0c9] px-3 py-2 text-sm text-[#795000]">
          Seller approval is required before listing products.
        </p>
      )}
      <AuthActions register />
    </AuthForm>
  );
}

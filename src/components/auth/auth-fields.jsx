"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

export function AuthField({ name, label, type = "text", ...props }) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <div className="min-w-0">
      <Label htmlFor={name} className="mb-2 text-sm font-semibold">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={visible ? "text" : type}
          required={type !== "file"}
          className="h-12 rounded-lg border-[#d3dfd6] bg-white px-3 text-[#182923] placeholder:text-[#66786d] focus-visible:border-[#14533f] focus-visible:ring-[#14533f]/15 file:mr-3 file:h-8 file:cursor-pointer file:rounded-md file:bg-[#e8f1e8] file:px-3 file:text-[#14533f] file:items-center"
          style={{ paddingRight: password ? 48 : undefined, paddingBlock: type === "file" ? 7 : undefined }}
          {...props}
        />
        {password && (
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center text-[#52675c] hover:text-[#14533f]"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

export function AuthActions({ register = false }) {
  return (
    <>
      <Button type="submit" className="h-12 w-full rounded-lg bg-[#14533f] font-semibold text-white hover:bg-[#102d25]">
        {register ? "Create account" : "Sign in"}
      </Button>
      <Button
        type="submit"
        value="google"
        formNoValidate
        className="h-12 w-full rounded-lg border border-[#d3dfd6] bg-white font-semibold text-[#14533f] hover:bg-[#e8f1e8]"
      >
        Continue with Google
      </Button>
      <p className="text-center text-sm text-[#52675c]">
        {register ? "Already have an account?" : "Don't have an account?"}{" "}
        <Link className="font-bold text-[#14533f] hover:underline" href={register ? "/login" : "/register"}>
          {register ? "Log in" : "Register"}
        </Link>
      </p>
    </>
  );
}

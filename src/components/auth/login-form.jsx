import { AuthForm } from "../auth-form";
import { AuthField, AuthActions } from "./auth-fields";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

export function LoginForm() {
  return (
    <AuthForm>
      <AuthField name="email" type="email" label="Email address" autoComplete="email" placeholder="you@example.com" />
      <AuthField
        name="password"
        type="password"
        label="Password"
        autoComplete="current-password"
        placeholder="Enter your password"
      />
      <Label className="flex cursor-pointer items-center gap-2 text-sm font-normal text-[#52675c]">
        <Checkbox
          name="remember"
          className="size-4 border-[#94a89b] bg-white data-checked:border-[#14533f] data-checked:bg-[#14533f] data-checked:text-white"
        />
        Keep me signed in
      </Label>
      <AuthActions />
    </AuthForm>
  );
}

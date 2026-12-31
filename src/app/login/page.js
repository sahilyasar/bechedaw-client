import { AuthLayout } from "@/components/auth/auth-layout";
import { LoginForm } from "@/components/auth/login-form";

export default function Login() {
  return (
    <AuthLayout title="Welcome back" description="Sign in to manage purchases and listings.">
      <LoginForm />
    </AuthLayout>
  );
}

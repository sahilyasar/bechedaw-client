import { LoginForm } from "@/components/auth/login-form";
import { BrandPanel } from "@/components/brand";
import { MobileNavbar } from "@/components/navbar";
import { ScreenGroup, Screen } from "@/components/market";
export default function Login() {
  return (
    <ScreenGroup>
      <Screen width={1440} height={1080} background="#f6f8f4">
        <BrandPanel />
        <LoginForm />
      </Screen>
      <Screen width={390} height={638} background="#f6f8f4">
        <MobileNavbar />
        <LoginForm mobile />
      </Screen>
    </ScreenGroup>
  );
}

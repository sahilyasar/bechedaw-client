import { AuthLayout } from "./auth/auth-layout";
import { Registration } from "./registration";

export function RegistrationPage({ seller = false }) {
  return (
    <AuthLayout
      title={seller ? "Create a seller account" : "Create your account"}
      description={seller ? "Apply to start selling through Bechedaw.com." : "Choose how you want to use Bechedaw.com."}
    >
      <Registration seller={seller} />
    </AuthLayout>
  );
}

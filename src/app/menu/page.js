import { MobileMenu } from "@/components/mobile-menu";
import { MobileNavbar } from "@/components/navbar";
import { Screen } from "@/components/market";
export default function Menu() {
  return (
    <Screen width={390} height={781} background="#f6f8f4">
      <MobileNavbar menuOpen />
      <MobileMenu />
    </Screen>
  );
}

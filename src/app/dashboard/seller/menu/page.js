import { MenuBackdrop, AccountMenu } from "@/components/account-menu";
import { Navbar } from "@/components/navbar";
import { Screen } from "@/components/market";

export default function Page() {
  return (
    <Screen width={1440} height={980} background="#f6f8f4">
      <Navbar signedIn />
      <MenuBackdrop browseHref="/listings" />
      <AccountMenu role="Seller" />
    </Screen>
  );
}

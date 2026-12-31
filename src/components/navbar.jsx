"use client";
import { authClient } from "@/lib/auth-client";
import { dashboardFor } from "@/lib/dashboard";
import { Brand } from "@/components/brand";
import { Box, Text, Action, Field } from "@/components/market";
import { InputGroup } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";

const links = [
  { title: "Home", href: "/", key: "home" },
  { title: "Browse Listings", href: "/listings", key: "listings" },
  { title: "Categories", href: "/categories", key: "categories" },
  { title: "About Us", href: "/about", key: "about" },
  { title: "Contact", href: "/contact", key: "contact" },
  { title: "AI Assistant ✦", href: "/assistant", key: "assistant" },
];
// The active label is bold, so its neighbors move slightly in the Figma frames.
const tabPositions = {
  home: [0, 59, 180, 270, 349, 421],
  listings: [0, 57, 182, 272, 351, 423],
  categories: [0, 57, 178, 271, 350, 422],
  about: [0, 57, 178, 268, 349, 421],
  contact: [0, 57, 178, 268, 347, 422],
};
function NavigationTabs({ active, signedIn }) {
  const positions = tabPositions[active];
  const start = (signedIn ? 321.5 : 339) - (positions[5] - 421) / 2;
  return (
    <Box x={start} y={16} width={507} height={44}>
      {links.map((link, index) => {
        const selected = active === link.key;
        const assistant = link.key === "assistant";
        return (
          <Text
            key={link.key}
            x={positions[index]}
            y={assistant ? 12.5 : 12}
            size={assistant ? 13 : 14}
            line={assistant ? 19 : 20}
            weight={selected ? 700 : 500}
            color={selected || assistant ? "#14533f" : "#66786d"}
            href={link.href}
          >
            {link.title}
          </Text>
        );
      })}
    </Box>
  );
}
function AccountControls({ signedIn, wideSearch, accountUrl }) {
  return (
    <Box x={signedIn ? 918 : 953} y={15} width={signedIn ? 458 : 423} height={46}>
      <form action="/listings">
        <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
          <Field
            name="search"
            x={9}
            y={12}
            width={132}
            height={20}
            label="Search"
            placeholder="Search finds…"
            size={14}
            color="#66786d"
          />
          <Action x={147} y={4} width={wideSearch ? 83 : 72} height={36} background="#14533f" color="#ffffff" submit>
            Search
          </Action>
        </Box>
      </form>
      {signedIn ? (
        <Box x={242} y={1} width={216} height={44}>
          <Text y={12} size={14} line={20} weight={500} color="#14533f" href="/dashboard/user/wishlist">
            {"♡   Wishlist"}
          </Text>
          <Action x={84} y={1} width={132} height={42} background="#dfe7de" color="#14533f" href={accountUrl}>
            My account ▾
          </Action>
        </Box>
      ) : (
        <Box x={242} y={1} width={181} height={44}>
          <Action y={1} width={72} height={42} background="#dfe7de" color="#14533f" href="/login">
            Login
          </Action>
          <Action x={82} y={1} width={99} height={42} background="#14533f" color="#ffffff" href="/register">
            Register
          </Action>
        </Box>
      )}
    </Box>
  );
}
export function Navbar({ active = "home", inactive = false, wideSearch = false }) {
  const { data } = authClient.useSession({ query: { disableCookieCache: true } });
  const signedIn = Boolean(data);
  const dashboard = data ? dashboardFor(data.user) : "/login";
  const accountUrl = ["/dashboard/user", "/dashboard/admin", "/dashboard/seller"].includes(dashboard)
    ? dashboard + "/menu"
    : dashboard;
  return (
    <div inert={inactive}>
      <Box width={1440} height={103} background="#ffffff">
        <Box width={1440} height={26} background="#e8f1e8">
          <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
            Good things deserve a second life.
          </Text>
          <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
            Our story →
          </Text>
        </Box>
        <Box y={26} width={1440} height={76}>
          <Brand x={64} y={20.5} />
          <NavigationTabs active={active} signedIn={signedIn} />
          <AccountControls accountUrl={accountUrl} signedIn={signedIn} wideSearch={wideSearch} />
        </Box>
        <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
      </Box>
    </div>
  );
}
export function MobileNavbar({ home = false, compact = false, menuOpen = false }) {
  const { data } = authClient.useSession();
  const signedIn = Boolean(data);
  return (
    <Box width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Brand y={home ? 2 : 1.5} />
        <Action
          x={compact ? 238 : 234}
          y={home ? 5 : 6}
          width={home ? 122 : 118}
          height={home ? 29 : 26}
          background="#dfe7de"
          color="#14533f"
          href={menuOpen ? undefined : "/menu"}
        >
          {signedIn ? "Account ▾" : "Menu ☰"}
        </Action>
      </Box>
      <form action="/listings">
        <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
          <Field
            name="search"
            x={11}
            y={12}
            width={333}
            height={20}
            label="Search"
            placeholder="Search pre-owned goods…"
            size={14}
            color="#66786d"
          />
        </Box>
      </form>
    </Box>
  );
}

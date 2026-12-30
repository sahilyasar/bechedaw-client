import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { InputGroup } from "@/components/ui/input-group";
import { SidebarMenu } from "@/components/ui/sidebar";
import { SidebarMenuItem } from "@/components/ui/sidebar";
import { Box, Text, Action, Field, Photo } from "@/components/market";
export function NavigationTabs({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={505} height={44}>
      <Text y={12} size={14} line={20} weight={700} color="#14533f">
        Home
      </Text>
      <Text x={59} y={12} size={14} line={20} weight={500} color="#66786d" href="/listings">
        Browse Listings
      </Text>
      <Text x={180} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={270} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={349} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={421} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function RightNavigationControls({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={423} height={46}>
      <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
        <Field x={9} y={12} width={132} height={20} label="Search" placeholder="Search finds…" size={14} color="#66786d" />
        <Action x={147} y={4} width={72} height={36} background="#14533f" color="#ffffff" href="/listings">
          Search
        </Action>
      </Box>
      <Box x={242} y={1} width={181} height={44}>
        <Action y={1} width={72} height={42} background="#dfe7de" color="#14533f" href="/login">
          Login
        </Action>
        <Action x={82} y={1} width={99} height={42} background="#14533f" color="#ffffff" href="/register">
          Register
        </Action>
      </Box>
    </Box>
  );
}
export function Navbar({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs x={339} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function PhoneCard({ x = 0, y = 0 }) {
  return (
    <Box
      as={Card}
      x={x}
      y={y}
      width={310}
      height={443}
      background="#ffffff"
      radius={12}
      border="#dfe7de"
      clip
      href="/listings/iphone-13"
    >
      <Box x={1} y={1} width={310} height={216} clip>
        <Box y={-47.98} width={930} height={623.92} clip>
          <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
        </Box>
      </Box>
      <Box x={1} y={217} width={310} height={225}>
        <Box x={14} y={14} width={282} height={22}>
          <Badge
            className="status absolute"
            style={{ left: 0, top: -3.5, width: 70, background: "#e8f1e8", color: "#14533f" }}
          >
            Like new
          </Badge>
          <Text x={78} y={2.5} size={12} line={17} color="#66786d">
            Electronics
          </Text>
        </Box>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          iPhone 13 · 128GB
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          Excellent battery, original box.
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          ৳ 38,500
        </Text>
        <Box x={14} y={143} width={282} height={17}>
          <Text size={12} line={17} color="#66786d">
            Dhaka • Verified seller
          </Text>
        </Box>
        <Box x={14} y={167} width={282} height={44} background="#dfe7de" radius={8}>
          <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#14533f" }}>
            View Details
          </span>
        </Box>
      </Box>
    </Box>
  );
}
export function LaptopCard({ x = 0, y = 0 }) {
  return (
    <Box as={Card} x={x} y={y} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
      <Box x={1} y={1} width={310} height={216} clip>
        <Box x={-310} y={-47.98} width={930} height={623.92} clip>
          <Photo src="/products.png" alt="Product image · MacBook Air M1" />
        </Box>
      </Box>
      <Box x={1} y={217} width={310} height={225}>
        <Box x={14} y={14} width={282} height={22}>
          <Badge
            className="status absolute"
            style={{ left: 0, top: -3.5, width: 50, background: "#e8f1e8", color: "#14533f" }}
          >
            Used
          </Badge>
          <Text x={58} y={2.5} size={12} line={17} color="#66786d">
            Electronics
          </Text>
        </Box>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          MacBook Air M1
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          8GB RAM, 256GB SSD.
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          ৳ 56,000
        </Text>
        <Box x={14} y={143} width={282} height={17}>
          <Text size={12} line={17} color="#66786d">
            Dhanmondi • Verified seller
          </Text>
        </Box>
        <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
          View Details
        </Action>
      </Box>
    </Box>
  );
}
export function ChairCard({ x = 0, y = 0 }) {
  return (
    <Box as={Card} x={x} y={y} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
      <Box x={1} y={1} width={310} height={216} clip>
        <Box x={-620} y={-47.98} width={930} height={623.92} clip>
          <Photo src="/products.png" alt="Product image · Accent lounge chair" />
        </Box>
      </Box>
      <Box x={1} y={217} width={310} height={225}>
        <Box x={14} y={14} width={282} height={22}>
          <Badge
            className="status absolute"
            style={{ left: 0, top: -3.5, width: 70, background: "#e8f1e8", color: "#14533f" }}
          >
            Like new
          </Badge>
          <Text x={78} y={2.5} size={12} line={17} color="#66786d">
            Furniture
          </Text>
        </Box>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          Accent lounge chair
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          Comfortable and barely used.
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          ৳ 7,500
        </Text>
        <Box x={14} y={143} width={282} height={17}>
          <Text size={12} line={17} color="#66786d">
            Rajshahi • Verified seller
          </Text>
        </Box>
        <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
          View Details
        </Action>
      </Box>
    </Box>
  );
}
export function CameraCard({ x = 0, y = 0 }) {
  return (
    <Box as={Card} x={x} y={y} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
      <Box x={1} y={1} width={310} height={216} clip>
        <Box y={-359.94} width={930} height={623.92} clip>
          <Photo src="/products.png" alt="Product image · Mirrorless camera" />
        </Box>
      </Box>
      <Box x={1} y={217} width={310} height={225}>
        <Box x={14} y={14} width={282} height={22}>
          <Badge
            className="status absolute"
            style={{ left: 0, top: -3.5, width: 50, background: "#e8f1e8", color: "#14533f" }}
          >
            Used
          </Badge>
          <Text x={58} y={2.5} size={12} line={17} color="#66786d">
            Electronics
          </Text>
        </Box>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          Mirrorless camera
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          Includes lens and strap.
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          ৳ 29,000
        </Text>
        <Box x={14} y={143} width={282} height={17}>
          <Text size={12} line={17} color="#66786d">
            Chattogram • Verified seller
          </Text>
        </Box>
        <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
          View Details
        </Action>
      </Box>
    </Box>
  );
}
export function FooterLinks({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function MobileNavigation({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Box y={2} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Action x={234} y={5} width={122} height={29} background="#dfe7de" color="#14533f" href="/menu">
          Menu ☰
        </Action>
      </Box>
      <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
        <Field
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
    </Box>
  );
}
export function NavigationTabs2({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={507} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={700} color="#14533f">
        Browse Listings
      </Text>
      <Text x={182} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={272} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={351} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={423} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar2({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs2 x={338} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function SearchControls({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={54}>
      <Box as={InputGroup} y={3} width={730} height={48} background="#ffffff" radius={8} border="#dfe7de">
        <Field
          x={13}
          y={13}
          width={690}
          height={22}
          label="Search"
          placeholder="Search iPhone, laptop, furniture…"
          size={15}
          color="#66786d"
        />
      </Box>
      <Action x={742} y={5} width={145} height={44} background="#14533f" color="#ffffff" href="/listings">
        Search
      </Action>
      <Action x={899} y={5} width={198} height={44} background="#dfe7de" color="#14533f">
        Newest first ▾
      </Action>
      <Action x={1109} y={5} width={192} height={44} background="#dfe7de" color="#14533f">
        Grid view
      </Action>
    </Box>
  );
}
export function BicycleCard({ x = 0, y = 0 }) {
  return (
    <Box as={Card} x={x} y={y} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
      <Box x={1} y={1} width={310} height={216} clip>
        <Box x={-310} y={-359.94} width={930} height={623.92} clip>
          <Photo src="/products.png" alt="Product image · City commuter bicycle" />
        </Box>
      </Box>
      <Box x={1} y={217} width={310} height={225}>
        <Box x={14} y={14} width={282} height={22}>
          <Badge
            className="status absolute"
            style={{ left: 0, top: -3.5, width: 50, background: "#e8f1e8", color: "#14533f" }}
          >
            Used
          </Badge>
          <Text x={58} y={2.5} size={12} line={17} color="#66786d">
            Vehicles
          </Text>
        </Box>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          City commuter bicycle
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          Smooth gears, recently serviced.
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          ৳ 12,500
        </Text>
        <Box x={14} y={143} width={282} height={17}>
          <Text size={12} line={17} color="#66786d">
            Dhaka • Verified seller
          </Text>
        </Box>
        <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
          View Details
        </Action>
      </Box>
    </Box>
  );
}
export function HeadphonesCard({ x = 0, y = 0 }) {
  return (
    <Box as={Card} x={x} y={y} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
      <Box x={1} y={1} width={310} height={216} clip>
        <Box x={-620} y={-359.94} width={930} height={623.92} clip>
          <Photo src="/products.png" alt="Product image · Wireless headphones" />
        </Box>
      </Box>
      <Box x={1} y={217} width={310} height={225}>
        <Box x={14} y={14} width={282} height={22}>
          <Badge
            className="status absolute"
            style={{ left: 0, top: -3.5, width: 91, background: "#e8f1e8", color: "#14533f" }}
          >
            Refurbished
          </Badge>
          <Text x={99} y={2.5} size={12} line={17} color="#66786d">
            Electronics
          </Text>
        </Box>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          Wireless headphones
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          Clear audio, tested battery.
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          ৳ 4,200
        </Text>
        <Box x={14} y={143} width={282} height={17}>
          <Text size={12} line={17} color="#66786d">
            Sylhet • Verified seller
          </Text>
        </Box>
        <Action x={14} y={167} width={282} height={44} background="#dfe7de" color="#14533f">
          View Details
        </Action>
      </Box>
    </Box>
  );
}
export function FooterLinks2({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function MobileNavigation2({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Box y={1.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Action x={234} y={6} width={118} height={26} background="#dfe7de" color="#14533f" href="/menu">
          Menu ☰
        </Action>
      </Box>
      <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
        <Field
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
    </Box>
  );
}
export function NavigationTabs3({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={507} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={700} color="#14533f" href="/listings">
        Browse Listings
      </Text>
      <Text x={182} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={272} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={351} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={423} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function RightNavigationControls2({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={458} height={46}>
      <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
        <Field x={9} y={12} width={132} height={20} label="Search" placeholder="Search finds…" size={14} color="#66786d" />
        <Action x={147} y={4} width={72} height={36} background="#14533f" color="#ffffff" href="/listings">
          Search
        </Action>
      </Box>
      <Box x={242} y={1} width={216} height={44}>
        <Text y={12} size={14} line={20} weight={500} color="#14533f" href="/dashboard/user/wishlist">
          {"♡   Wishlist"}
        </Text>
        <Action x={84} y={1} width={132} height={42} background="#dfe7de" color="#14533f" href="/dashboard/user/menu">
          My account ▾
        </Action>
      </Box>
    </Box>
  );
}
export function Navbar3({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs3 x={320.5} y={16} />
        <RightNavigationControls2 x={918} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function FooterLinks3({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function MobileNavigation3({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Box y={1.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Action x={234} y={6} width={118} height={26} background="#dfe7de" color="#14533f" href="/menu">
          Account ▾
        </Action>
      </Box>
      <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
        <Field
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
    </Box>
  );
}
export function NavigationTabs4({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={506} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={500} color="#66786d" href="/listings">
        Browse Listings
      </Text>
      <Text x={178} y={12} size={14} line={20} weight={700} color="#14533f">
        Categories
      </Text>
      <Text x={271} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={350} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={422} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar4({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs4 x={338.5} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function FooterLinks4({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function NavigationTabs5({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={505} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={500} color="#66786d" href="/listings">
        Browse Listings
      </Text>
      <Text x={178} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={268} y={12} size={14} line={20} weight={700} color="#14533f">
        About Us
      </Text>
      <Text x={349} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={421} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar5({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs5 x={339} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function FooterLinks5({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function NavigationTabs6({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={506} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={500} color="#66786d" href="/listings">
        Browse Listings
      </Text>
      <Text x={178} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={268} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={347} y={12} size={14} line={20} weight={700} color="#14533f">
        Contact
      </Text>
      <Text x={422} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar6({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs6 x={338.5} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function FooterLinks6({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function BrandPanel({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={610} height={1080} background="#102d25">
      <Box x={50} y={50} width={166} height={35} href="/">
        <Text size={24} line={35} weight={700} color="#ffffff">
          bechedaw
        </Text>
        <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
          .com
        </Text>
      </Box>
      <Box x={50} y={109} width={510} height={340} radius={14} clip>
        <Photo src="/community.png" alt="Community lifestyle photo" />
      </Box>
      <Text x={50} y={473} size={43} line={50} weight={800} heading color="#ffffff">
        {"Find a new home\nfor good things."}
      </Text>
      <Text x={50} y={597} size={19} line={28} color="#ddefc5">
        {"Join a trusted community of people who buy, sell and\nreuse."}
      </Text>
      <Text x={50} y={677} size={14} line={20} weight={500} color="#ddefc5">
        {"Verified sellers  •  Secure transactions"}
      </Text>
    </Box>
  );
}
export function MobileNavigation4({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Box y={1.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Action x={238} y={6} width={118} height={26} background="#dfe7de" color="#14533f" href="/menu">
          Menu ☰
        </Action>
      </Box>
      <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
        <Field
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
    </Box>
  );
}
export function NavigationTabs7({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={505} height={44}>
      <Text y={12} size={14} line={20} weight={700} color="#14533f" href="/">
        Home
      </Text>
      <Text x={59} y={12} size={14} line={20} weight={500} color="#66786d" href="/listings">
        Browse Listings
      </Text>
      <Text x={180} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={270} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={349} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={421} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar7({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs7 x={321.5} y={16} />
        <RightNavigationControls2 x={918} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function FooterLinks7({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/terms">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} y={6} width={110} height={32} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
export function NavigationTabs8({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={507} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={700} color="#14533f" href="/listings">
        Browse Listings
      </Text>
      <Text x={182} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={272} y={12} size={14} line={20} weight={500} color="#66786d" href="/about">
        About Us
      </Text>
      <Text x={351} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={423} y={12.5} size={13} line={19} weight={500} color="#14533f">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar8({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs8 x={320.5} y={16} />
        <RightNavigationControls2 x={918} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function MobileNavigation5({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Box y={1.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Action x={238} y={6} width={118} height={26} background="#dfe7de" color="#14533f" href="/menu">
          Account ▾
        </Action>
      </Box>
      <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
        <Field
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
    </Box>
  );
}

export function RightNavigationControls3({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={423} height={46}>
      <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
        <Field x={9} y={12} width={132} height={20} label="Search" placeholder="Search finds…" size={14} color="#66786d" />
        <Action x={147} y={4} width={83} height={36} background="#14533f" color="#ffffff" href="/listings">
          Search
        </Action>
      </Box>
      <Box x={242} y={1} width={181} height={44}>
        <Action y={1} width={72} height={42} background="#dfe7de" color="#14533f" href="/login">
          Login
        </Action>
        <Action x={82} y={1} width={99} height={42} background="#14533f" color="#ffffff" href="/register">
          Register
        </Action>
      </Box>
    </Box>
  );
}
export function Navbar9({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs7 x={339} y={16} />
        <RightNavigationControls3 x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function Navbar10({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs7 x={339} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function RightNavigationControls4({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={458} height={46}>
      <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
        <Field x={9} y={12} width={132} height={20} label="Search" placeholder="Search finds…" size={14} color="#66786d" />
        <Action x={147} y={4} width={72} height={36} background="#14533f" color="#ffffff" href="/listings">
          Search
        </Action>
      </Box>
      <Box x={242} y={1} width={216} height={44}>
        <Text y={12} size={14} line={20} weight={500} color="#14533f" href="/dashboard/user/wishlist">
          {"♡   Wishlist"}
        </Text>
        <Action x={84} y={1} width={132} height={42} background="#dfe7de" color="#14533f">
          My account ▾
        </Action>
      </Box>
    </Box>
  );
}
export function Navbar11({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs7 x={321.5} y={16} />
        <RightNavigationControls4 x={918} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function Navbar12({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs3 x={338} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function RightNavigationControls5({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={423} height={46}>
      <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
        <Field x={9} y={12} width={132} height={20} label="Search" placeholder="Search finds…" size={14} color="#66786d" />
        <Box x={147} y={4} width={72} height={36} background="#14533f" radius={8}>
          <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#ffffff" }}>
            Search
          </span>
        </Box>
      </Box>
      <Box x={242} y={1} width={181} height={44}>
        <Box y={1} width={72} height={42} background="#dfe7de" radius={8}>
          <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#14533f" }}>
            Login
          </span>
        </Box>
        <Box x={82} y={1} width={99} height={42} background="#14533f" radius={8}>
          <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#ffffff" }}>
            Register
          </span>
        </Box>
      </Box>
    </Box>
  );
}
export function Navbar13({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35}>
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Box x={338} y={16} width={507} height={44}>
          <Text y={12} size={14} line={20} weight={500} color="#66786d">
            Home
          </Text>
          <Text x={57} y={12} size={14} line={20} weight={700} color="#14533f">
            Browse Listings
          </Text>
          <Text x={182} y={12} size={14} line={20} weight={500} color="#66786d">
            Categories
          </Text>
          <Text x={272} y={12} size={14} line={20} weight={500} color="#66786d">
            About Us
          </Text>
          <Text x={351} y={12} size={14} line={20} weight={500} color="#66786d">
            Contact
          </Text>
          <Text x={423} y={12.5} size={13} line={19} weight={500} color="#14533f">
            AI Assistant ✦
          </Text>
        </Box>
        <RightNavigationControls5 x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function RightNavigationControls6({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={458} height={46}>
      <Box as={InputGroup} y={1} width={228} height={44} background="#f6f8f4" radius={10} border="#dfe7de">
        <Field x={9} y={12} width={132} height={20} label="Search" placeholder="Search finds…" size={14} color="#66786d" />
        <Box x={147} y={4} width={72} height={36} background="#14533f" radius={8}>
          <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#ffffff" }}>
            Search
          </span>
        </Box>
      </Box>
      <Box x={242} y={1} width={216} height={44}>
        <Text y={12} size={14} line={20} weight={500} color="#14533f">
          {"♡   Wishlist"}
        </Text>
        <Box x={84} y={1} width={132} height={42} background="#dfe7de" radius={8}>
          <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#14533f" }}>
            My account ▾
          </span>
        </Box>
      </Box>
    </Box>
  );
}
export function Navbar14({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35}>
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Box x={320.5} y={16} width={507} height={44}>
          <Text y={12} size={14} line={20} weight={500} color="#66786d">
            Home
          </Text>
          <Text x={57} y={12} size={14} line={20} weight={700} color="#14533f">
            Browse Listings
          </Text>
          <Text x={182} y={12} size={14} line={20} weight={500} color="#66786d">
            Categories
          </Text>
          <Text x={272} y={12} size={14} line={20} weight={500} color="#66786d">
            About Us
          </Text>
          <Text x={351} y={12} size={14} line={20} weight={500} color="#66786d">
            Contact
          </Text>
          <Text x={423} y={12.5} size={13} line={19} weight={500} color="#14533f">
            AI Assistant ✦
          </Text>
        </Box>
        <RightNavigationControls6 x={918} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function MobileNavigation6({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={390} height={116} background="#ffffff">
      <Box x={16} y={16} width={358} height={38}>
        <Box y={1.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <Action x={238} y={6} width={118} height={26} background="#dfe7de" color="#14533f">
          Account ▾
        </Action>
      </Box>
      <Box as={InputGroup} x={16} y={62} width={358} height={44} background="#f6f8f4" radius={8} border="#dfe7de">
        <Field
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
    </Box>
  );
}
export function NavigationTabs9({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={505} height={44}>
      <Text y={12} size={14} line={20} weight={500} color="#66786d" href="/">
        Home
      </Text>
      <Text x={57} y={12} size={14} line={20} weight={500} color="#66786d" href="/listings">
        Browse Listings
      </Text>
      <Text x={178} y={12} size={14} line={20} weight={500} color="#66786d" href="/categories">
        Categories
      </Text>
      <Text x={268} y={12} size={14} line={20} weight={700} color="#14533f" href="/about">
        About Us
      </Text>
      <Text x={349} y={12} size={14} line={20} weight={500} color="#66786d" href="/contact">
        Contact
      </Text>
      <Text x={421} y={12.5} size={13} line={19} weight={500} color="#14533f" href="/assistant">
        AI Assistant ✦
      </Text>
    </Box>
  );
}
export function Navbar15({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1440} height={103} background="#ffffff">
      <Box width={1440} height={26} background="#e8f1e8">
        <Text x={585.5} y={4.5} size={12} line={17} weight={500} color="#14533f">
          Good things deserve a second life.
        </Text>
        <Text x={786.5} y={4.5} size={12} line={17} weight={700} color="#14533f" href="/about">
          Our story →
        </Text>
      </Box>
      <Box y={26} width={1440} height={76}>
        <Box x={64} y={20.5} width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#14533f">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#14533f">
            .com
          </Text>
        </Box>
        <NavigationTabs9 x={339} y={16} />
        <RightNavigationControls x={953} y={15} />
      </Box>
      <Box as={Separator} y={102} width={1440} height={1} background="#dfe7de"></Box>
    </Box>
  );
}
export function FooterLinks8({ x = 0, y = 0 }) {
  return (
    <Box x={x} y={y} width={1312} height={186}>
      <Box y={48.5} width={300} height={89}>
        <Box width={166} height={35} href="/">
          <Text size={24} line={35} weight={700} color="#ffffff">
            bechedaw
          </Text>
          <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
            .com
          </Text>
        </Box>
        <Text y={45} size={15} line={22} color="#ddefc5">
          {"Buy thoughtfully. Sell confidently. Give\ngood things a second life."}
        </Text>
      </Box>
      <Box x={372} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Explore
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/">
          Home
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/listings">
          Browse Listings
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5" href="/categories">
          Categories
        </Text>
      </Box>
      <Box x={592} y={37} width={148} height={112}>
        <Text size={15} line={22} weight={700} color="#ffffff">
          Support
        </Text>
        <Text y={32} size={14} line={20} color="#ddefc5" href="/about">
          About Us
        </Text>
        <Text y={62} size={14} line={20} color="#ddefc5" href="/contact">
          Contact
        </Text>
        <Text y={92} size={14} line={20} color="#ddefc5">
          Terms of service
        </Text>
      </Box>
      <Box x={812} y={36} width={350} height={114}>
        <Text size={18} line={26} weight={700} color="#ffffff">
          Stay in the loop
        </Text>
        <Text y={38} size={14} line={20} color="#ddefc5">
          Get updates on great finds and marketplace news.
        </Text>
        <Box y={70} width={330} height={44} background="#ffffff" radius={8}>
          <Text x={6} y={12} size={14} line={20} color="#66786d">
            Your email
          </Text>
          <Action x={202} width={110} height={44} background="#14533f" color="#ffffff">
            Subscribe
          </Action>
        </Box>
      </Box>
    </Box>
  );
}
const menus = {
  BUYER: [
    { title: "Overview", href: "/dashboard/user" },
    { title: "My Orders", href: "/dashboard/user/orders" },
    { title: "Wishlist", href: "/dashboard/user/wishlist" },
    { title: "My Reviews", href: "/dashboard/user/reviews" },
    { title: "Become a Seller", href: "/become-a-seller" },
    { title: "Profile Settings", href: "/dashboard/user/profile" },
  ],
  SELLER: [
    { title: "Overview", href: "/dashboard/seller" },
    { title: "My Listings", href: "/dashboard/seller/listings" },
    { title: "Create Listing", href: "/dashboard/seller/listings/create" },
    { title: "My Sales", href: "/dashboard/seller/sales" },
    { title: "My Purchases", href: "/dashboard/seller/purchases" },
    { title: "Profile Settings", href: "/dashboard/seller/profile" },
  ],
  ADMIN: [
    { title: "Overview", href: "/dashboard/admin" },
    { title: "Manage Users", href: "/dashboard/admin/users" },
    { title: "Manage Sellers", href: "/dashboard/admin/sellers" },
    { title: "Manage Listings", href: "/dashboard/admin/listings" },
    { title: "Manage Categories", href: "/dashboard/admin/categories" },
    { title: "Manage Orders", href: "/dashboard/admin/orders" },
    { title: "Transactions", href: "/dashboard/admin/transactions" },
    { title: "Manage Reviews", href: "/dashboard/admin/reviews" },
  ],
};
export function Sidebar({ role, active, height }) {
  const items = menus[role];
  const bottom = 142 + items.length * 56;
  return (
    <Box as={Separator} width={248} height={height} background="#102d25">
      <Box x={20} y={20} width={166} height={35} href="/">
        <Text size={24} line={35} weight={700} color="#ffffff">
          bechedaw
        </Text>
        <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
          .com
        </Text>
      </Box>
      <Text x={20} y={67} size={11} line={16} weight={700} color="#ddefc5">
        {role} WORKSPACE
      </Text>
      <Box as={Separator} x={20} y={95} width={208} height={1} background="#14533f" />
      <SidebarMenu className="workspace-links">
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <Link href={item.href} aria-current={active === item.title ? "page" : undefined}>
              {item.title}
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <Action x={20} y={bottom} width={208} height={44} background="#dfe7de" color="#14533f" href={items[0].href + "/menu"}>
        ← Back to website
      </Action>
      <Text x={20} y={bottom + 56} size={14} line={20} weight={500} color="#ddefc5" href="/">
        Logout
      </Text>
    </Box>
  );
}

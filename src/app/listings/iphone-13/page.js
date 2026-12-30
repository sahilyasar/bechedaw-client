import { Footer } from "@/components/footer";
import { Heading } from "@/components/headings";
import { ListingRow } from "@/components/listing-card";
import { Navbar, MobileNavbar } from "@/components/navbar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action, Photo } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <>
      <Screen width={1440} height={1725} background="#f6f8f4">
        <Navbar active="listings" signedIn />
        <Box x={64} y={150} width={1312} height={1215}>
          <Text size={13} line={19} color="#66786d">
            {"Home  /  Electronics  /  iPhone 13"}
          </Text>
          <Box y={47} width={1312} height={605}>
            <Box width={650} height={603}>
              <Box width={650} height={484} radius={14} clip>
                <Box y={-85.06} width={1950} height={1308.23} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Box y={498} width={650} height={105}>
                <Box y={4.5} width={118} height={96} radius={8} clip>
                  <Box y={-11.37} width={354} height={237.49} clip>
                    <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                  </Box>
                </Box>
                <Box x={130} y={4.5} width={118} height={96} radius={8} clip>
                  <Box y={-11.37} width={354} height={237.49} clip>
                    <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                  </Box>
                </Box>
                <Box x={260} y={4.5} width={118} height={96} radius={8} clip>
                  <Box y={-11.37} width={354} height={237.49} clip>
                    <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box as={Card} x={686} width={626} height={605} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={29} y={29} width={570} height={29}>
                <Badge
                  className="status absolute"
                  style={{ left: 0, top: 0, width: 70, background: "#e8f1e8", color: "#14533f" }}
                >
                  Like new
                </Badge>
                <Badge
                  className="status absolute"
                  style={{ left: 78, top: 0, width: 103, background: "#e5eefa", color: "#315e9a" }}
                >
                  Verified listing
                </Badge>
              </Box>
              <Text x={29} y={74} size={38} line={44} weight={700} heading color="#102d25">
                iPhone 13 · 128GB
              </Text>
              <Text x={29} y={134} size={36} line={42} weight={700} heading color="#14533f">
                ৳ 38,500
              </Text>
              <Text x={29} y={192} size={15} line={22} color="#66786d">
                {"Dhaka, Bangladesh   •   Posted 2 days ago"}
              </Text>
              <Box as={Separator} x={29} y={230} width={570} height={1} background="#dfe7de"></Box>
              <Text x={29} y={247} size={20} line={29} weight={700} color="#182923">
                Description
              </Text>
              <Text x={29} y={292} size={16} line={23} color="#66786d">
                {
                  "Excellent condition, 128GB storage, original box included. Battery health 87%.\nNo repairs or cracks. Fully functional."
                }
              </Text>
              <Box as={Separator} x={29} y={354} width={570} height={1} background="#dfe7de"></Box>
              <Box x={29} y={371} width={570} height={50}>
                <Box y={1} width={48} height={48} background="#e8f1e8" radius={24}>
                  <Text x={13.5} y={12.5} size={16} line={23} weight={700} color="#14533f">
                    TH
                  </Text>
                </Box>
                <Box x={62} width={380} height={50}>
                  <Text size={18} line={26} weight={700} color="#182923">
                    {"Tanvir Hasan  ✓ Verified"}
                  </Text>
                  <Text y={30} size={14} line={20} color="#66786d">
                    {"4.8 ★  •  24 community reviews"}
                  </Text>
                </Box>
              </Box>
              <Action x={29} y={437} width={570} height={44} background="#14533f" color="#ffffff" href="/checkout">
                Buy Now
              </Action>
              <Action
                x={29}
                y={497}
                width={570}
                height={44}
                background="#dfe7de"
                color="#14533f"
                href="/dashboard/user/wishlist"
              >
                {"♡  Save to wishlist"}
              </Action>
              <Text x={29} y={557} size={13} line={19} color="#66786d">
                Secure checkout. Payment verified before order confirmation.
              </Text>
            </Box>
          </Box>
          <Box y={680} width={1312} height={64}>
            <Heading variant="section" title="You may also like" description="More great finds from the marketplace." />
          </Box>
          <ListingRow y={772} spacing={334} items={["laptop", "camera", "bicycle", "headphones"]} />
        </Box>
        <Footer y={1407} />
      </Screen>
      <Screen width={390} height={934} background="#f6f8f4">
        <MobileNavbar signedIn />
        <Box x={16} y={138} width={358} height={748}>
          <Box width={358} height={270} radius={12} clip>
            <Box y={-45.13} width={1074} height={720.53} clip>
              <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
            </Box>
          </Box>
          <Box y={288} width={358} height={29}>
            <Badge
              className="status absolute"
              style={{ left: 0, top: 0, width: 70, background: "#e8f1e8", color: "#14533f" }}
            >
              Like new
            </Badge>
            <Badge
              className="status absolute"
              style={{ left: 78, top: 0, width: 103, background: "#e5eefa", color: "#315e9a" }}
            >
              Verified listing
            </Badge>
          </Box>
          <Text y={335} size={27} line={39} weight={700} color="#102d25">
            iPhone 13 · 128GB
          </Text>
          <Text y={392} size={29} line={34} weight={700} heading color="#14533f">
            ৳ 38,500
          </Text>
          <Text y={444} size={14} line={20} color="#66786d">
            Dhaka · Posted 2 days ago
          </Text>
          <Text y={482} size={15} line={22} color="#182923">
            {"Excellent condition, 128GB storage, original box\nincluded. No cracks or repairs."}
          </Text>
          <Box as={Card} y={544} width={358} height={80} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#14533f">
              {"Tanvir Hasan ✓ Verified"}
            </Text>
            <Text x={15} y={46} size={13} line={19} color="#66786d">
              4.8 ★ · 24 community reviews
            </Text>
          </Box>
          <Action y={642} width={358} height={44} background="#14533f" color="#ffffff" href="/checkout">
            Buy Now
          </Action>
          <Action y={704} width={358} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user/orders">
            {"♡ Save to wishlist"}
          </Action>
        </Box>
      </Screen>
    </>
  );
}

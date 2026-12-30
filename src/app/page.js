import { Brand } from "@/components/brand";
import { Footer } from "@/components/footer";
import { Heading } from "@/components/headings";
import { CategoryRow, ListingRow } from "@/components/listing-card";
import { Navbar, MobileNavbar } from "@/components/navbar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action, Photo } from "@/components/market";

export default function Page() {
  return (
    <>
      <Screen width={1440} height={2882} background="#f6f8f4">
        <Navbar />
        <Box x={64} y={144} width={1312} height={2378}>
          <Box width={1312} height={480} background="#102d25" radius={20} clip>
            <Box width={642} height={480}>
              <Badge
                className="status absolute"
                style={{ left: 42, top: 64, width: 197, background: "#ddefc5", color: "#102d25" }}
              >
                SHOP SMARTER. LIVE LIGHTER.
              </Badge>
              <Text x={42} y={111} size={56} line={65} weight={800} heading color="#ffffff">
                {"A second life for\ngreat things."}
              </Text>
              <Text x={42} y={259} size={20} line={29} color="#ddefc5">
                {
                  "Discover quality pre-owned goods near you, or turn the\nthings you no longer need into something valuable."
                }
              </Text>
              <Box x={42} y={335} width={360} height={44}>
                <Action width={168} height={44} background="#14533f" color="#ffffff" href="/register/seller">
                  Start Selling
                </Action>
                <Action x={180} width={180} height={44} background="#dfe7de" color="#14533f" href="/listings">
                  Explore Listings
                </Action>
              </Box>
              <Text x={42} y={397} size={13} line={19} weight={500} color="#ddefc5">
                {"Verified sellers  •  Secure checkout  •  Community reviews"}
              </Text>
            </Box>
            <Box x={642} width={670} height={480} clip>
              <Photo src="/community.png" alt="Community lifestyle photo" />
            </Box>
          </Box>
          <Box y={508} width={1312} height={64}>
            <Heading variant="section" title="Shop by category" description="Find something for every part of your day." />
            <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href="/categories">
              View all categories
            </Action>
          </Box>
          <CategoryRow y={600} />
          <Box y={833} width={1312} height={64}>
            <Heading
              variant="section"
              title="Featured finds"
              description="Handpicked, approved listings worth a closer look."
            />
            <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href="/listings">
              Browse all listings
            </Action>
          </Box>
          <ListingRow y={925} spacing={334} items={["phone", "laptop", "chair", "camera"]} />
          <Box y={1396} width={1312} height={282} background="#e8f1e8" radius={16}>
            <Box x={28} y={28} width={1256} height={66}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                Good deals, made simple.
              </Text>
              <Text y={43} size={16} line={23} color="#66786d">
                From your first listing to your next great find.
              </Text>
            </Box>
            <Box x={28} y={114} width={1256} height={140}>
              <Box as={Card} width={300} height={140} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                  Create an account
                </Text>
                <Text x={21} y={57} size={14} line={20} color="#66786d">
                  Choose to buy or sell.
                </Text>
              </Box>
              <Box as={Card} x={318} width={300} height={140} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                  Find or list a product
                </Text>
                <Text x={21} y={57} size={14} line={20} color="#66786d">
                  Browse nearby or publish your item.
                </Text>
              </Box>
              <Box as={Card} x={636} width={300} height={140} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                  Pay securely
                </Text>
                <Text x={21} y={57} size={14} line={20} color="#66786d">
                  Complete a protected checkout.
                </Text>
              </Box>
              <Box as={Card} x={954} width={300} height={140} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                  Receive & review
                </Text>
                <Text x={21} y={57} size={14} line={20} color="#66786d">
                  {"Complete the order and share\nfeedback."}
                </Text>
              </Box>
            </Box>
          </Box>
          <Box y={1706} width={1312} height={64}>
            <Heading variant="section" title="Why Bechedaw?" description="Confidence every step of the way." />
          </Box>
          <Box y={1798} width={1312} height={140}>
            <Box as={Card} width={252} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Verified sellers
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Checked before they sell.
              </Text>
            </Box>
            <Box as={Card} x={264} width={252} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Moderated listings
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Reviewed by our team.
              </Text>
            </Box>
            <Box as={Card} x={528} width={252} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Secure payments
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Pay through a gateway.
              </Text>
            </Box>
            <Box as={Card} x={792} width={252} height={140} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                Community reviews
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Real buyer experiences.
              </Text>
            </Box>
            <Box
              as={Card}
              x={1056}
              width={252}
              height={140}
              background="#ffffff"
              radius={12}
              border="#dfe7de"
              href="/assistant"
            >
              <Text x={21} y={21} size={18} line={26} weight={700} color="#14533f">
                AI shopping assistant
              </Text>
              <Text x={21} y={57} size={14} line={20} color="#66786d">
                Get tailored recommendations.
              </Text>
            </Box>
          </Box>
          <Box y={1966} width={1312} height={220}>
            <Box width={1312} height={64}>
              <Heading
                variant="section"
                title="Loved by the community"
                description="Sample testimonials for the prototype."
              />
            </Box>
            <Box y={78} width={1312} height={142}>
              <Box as={Card} width={424} height={142} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={15} line={22} weight={700} color="#14533f">
                  ★★★★★
                </Text>
                <Text x={21} y={51} size={15} line={22} weight={500} color="#182923">
                  {"“I found a great laptop within my budget. It was\nexactly as described.”"}
                </Text>
                <Text x={21} y={103} size={13} line={19} color="#66786d">
                  Ayesha R. · Buyer
                </Text>
              </Box>
              <Box as={Card} x={444} width={424} height={142} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={15} line={22} weight={700} color="#14533f">
                  ★★★★★
                </Text>
                <Text x={21} y={51} size={15} line={22} weight={500} color="#182923">
                  “Listing my old furniture was straightforward and fast.”
                </Text>
                <Text x={21} y={81} size={13} line={19} color="#66786d">
                  Tanvir H. · Seller
                </Text>
              </Box>
              <Box as={Card} x={888} width={424} height={142} background="#ffffff" radius={12} border="#dfe7de">
                <Text x={21} y={21} size={15} line={22} weight={700} color="#14533f">
                  ★★★★★
                </Text>
                <Text x={21} y={51} size={15} line={22} weight={500} color="#182923">
                  {"“The verified seller badge made me feel more\ncomfortable buying.”"}
                </Text>
                <Text x={21} y={103} size={13} line={19} color="#66786d">
                  Nabila S. · Buyer
                </Text>
              </Box>
            </Box>
          </Box>
          <Box y={2214} width={1312} height={164} background="#ddefc5" radius={16}>
            <Box x={28} y={48} width={920} height={68}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                {"Clear some space. Make someone's day."}
              </Text>
              <Text y={45} size={16} line={23} color="#14533f">
                Give your unused things a new home with a verified seller account.
              </Text>
            </Box>
            <Action x={978} y={60} width={200} height={44} background="#14533f" color="#ffffff" href="/register/seller">
              Start Selling
            </Action>
          </Box>
        </Box>
        <Footer y={2564} />
      </Screen>
      <Screen width={390} height={2308} background="#f6f8f4">
        <MobileNavbar home />
        <Box x={16} y={138} width={358} height={2122}>
          <Box width={358} height={498} background="#102d25" radius={14}>
            <Text x={18} y={18} size={34} line={39} weight={800} heading color="#ffffff">
              {"A second life for\ngreat things."}
            </Text>
            <Text x={18} y={110} size={16} line={23} color="#ddefc5">
              {"Discover quality pre-owned goods near\nyou."}
            </Text>
            <Action x={18} y={170} width={322} height={44} background="#14533f" color="#ffffff" href="/register">
              Start Selling
            </Action>
            <Action x={18} y={228} width={322} height={44} background="#dfe7de" color="#14533f" href="/listings">
              Explore Listings
            </Action>
            <Box x={18} y={286} width={322} height={194} radius={10} clip>
              <Photo src="/community.png" alt="Community lifestyle photo" />
            </Box>
          </Box>
          <Text y={516} size={27} line={39} weight={700} color="#102d25">
            Shop by category
          </Text>
          <Box y={573} width={358} height={60}>
            <Box as={Card} width={173} height={60} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={11} y={11} size={15} line={22} weight={700} color="#14533f">
                Electronics
              </Text>
              <Text x={11} y={38} size={12} line={17} color="#66786d">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={185} width={173} height={60} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={11} y={11} size={15} line={22} weight={700} color="#14533f">
                Furniture
              </Text>
              <Text x={11} y={38} size={12} line={17} color="#66786d">
                Explore →
              </Text>
            </Box>
          </Box>
          <Box y={651} width={358} height={60}>
            <Box as={Card} width={173} height={60} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={11} y={11} size={15} line={22} weight={700} color="#14533f">
                Vehicles
              </Text>
              <Text x={11} y={38} size={12} line={17} color="#66786d">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={185} width={173} height={60} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={11} y={11} size={15} line={22} weight={700} color="#14533f">
                Books
              </Text>
              <Text x={11} y={38} size={12} line={17} color="#66786d">
                Explore →
              </Text>
            </Box>
          </Box>
          <Box y={729} width={358} height={60}>
            <Box as={Card} width={173} height={60} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={11} y={11} size={15} line={22} weight={700} color="#14533f">
                Fashion
              </Text>
              <Text x={11} y={38} size={12} line={17} color="#66786d">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={185} width={173} height={60} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={11} y={11} size={15} line={22} weight={700} color="#14533f">
                Appliances
              </Text>
              <Text x={11} y={38} size={12} line={17} color="#66786d">
                Explore →
              </Text>
            </Box>
          </Box>
          <Text y={807} size={27} line={39} weight={700} color="#102d25">
            Featured finds
          </Text>
          <ListingRow y={864} spacing={185} items={["phone", "laptop"]} layout="mobile" />
          <ListingRow y={1186} spacing={185} items={["chair", "camera"]} layout="mobile" />
          <Text y={1508} size={27} line={39} weight={700} color="#102d25">
            How it works
          </Text>
          <Box as={Card} y={1565} width={358} height={73} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={13} y={13} size={16} line={23} weight={700} color="#14533f">
              Create an account
            </Text>
            <Text x={13} y={41} size={13} line={19} color="#66786d">
              Choose to buy or sell.
            </Text>
          </Box>
          <Box as={Card} y={1656} width={358} height={73} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={13} y={13} size={16} line={23} weight={700} color="#14533f">
              Find or list a product
            </Text>
            <Text x={13} y={41} size={13} line={19} color="#66786d">
              Browse or submit a listing.
            </Text>
          </Box>
          <Box as={Card} y={1747} width={358} height={73} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={13} y={13} size={16} line={23} weight={700} color="#14533f">
              Pay securely
            </Text>
            <Text x={13} y={41} size={13} line={19} color="#66786d">
              Complete a secure transaction.
            </Text>
          </Box>
          <Box as={Card} y={1838} width={358} height={73} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={13} y={13} size={16} line={23} weight={700} color="#14533f">
              Receive and review
            </Text>
            <Text x={13} y={41} size={13} line={19} color="#66786d">
              Confirm delivery and leave feedback.
            </Text>
          </Box>
          <Action y={1929} width={358} height={44} background="#14533f" color="#ffffff" href="/assistant">
            Ask Bechedaw Assistant
          </Action>
          <Box y={1991} width={358} height={131} background="#102d25" radius={12}>
            <Brand x={18} y={18} light />
            <Text x={18} y={65} size={13} line={19} color="#ddefc5">
              Home • Browse • Categories • About • Contact
            </Text>
            <Text x={18} y={96} size={12} line={17} color="#ddefc5">
              © 2026 Bechedaw.com
            </Text>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

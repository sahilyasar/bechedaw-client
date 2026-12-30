import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action, Photo } from "@/components/market";
import { Navbar, PhoneCard, LaptopCard, ChairCard, CameraCard, FooterLinks, MobileNavigation } from "@/components/sections";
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
            <Box width={1030} height={64}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                Shop by category
              </Text>
              <Text y={42} size={15} line={22} color="#66786d">
                Find something for every part of your day.
              </Text>
            </Box>
            <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href="/categories">
              View all categories
            </Action>
          </Box>
          <Box y={600} width={1312} height={205}>
            <Box as={Card} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Electronics
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Phones & gadgets
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={221} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-350} y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Furniture
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Home & living
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={442} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-175} y={-221.16} width={525} height={352.22} clip>
                  <Photo src="/products.png" alt="Product image · City commuter bicycle" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Vehicles
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Bikes & more
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={663} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/more-products.png" alt="Photo atlas" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Books
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Read & learn
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={884} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-175} y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/more-products.png" alt="Photo atlas" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Fashion
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                Clothing & bags
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
            <Box as={Card} x={1105} width={205} height={205} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={15} y={15} width={175} height={86} radius={8} clip>
                <Box x={-350} y={-45.05} width={525} height={352.22} clip>
                  <Photo src="/more-products.png" alt="Photo atlas" />
                </Box>
              </Box>
              <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
                Appliances
              </Text>
              <Text x={15} y={142} size={13} line={19} color="#66786d">
                For your home
              </Text>
              <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
                Explore →
              </Text>
            </Box>
          </Box>
          <Box y={833} width={1312} height={64}>
            <Box width={1030} height={64}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                Featured finds
              </Text>
              <Text y={42} size={15} line={22} color="#66786d">
                Handpicked, approved listings worth a closer look.
              </Text>
            </Box>
            <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href="/listings">
              Browse all listings
            </Action>
          </Box>
          <Box y={925} width={1312} height={443}>
            <PhoneCard />
            <LaptopCard x={334} />
            <ChairCard x={668} />
            <CameraCard x={1002} />
          </Box>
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
            <Box width={1030} height={64}>
              <Text size={32} line={37} weight={700} heading color="#102d25">
                Why Bechedaw?
              </Text>
              <Text y={42} size={15} line={22} color="#66786d">
                Confidence every step of the way.
              </Text>
            </Box>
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
              <Box width={1030} height={64}>
                <Text size={32} line={37} weight={700} heading color="#102d25">
                  Loved by the community
                </Text>
                <Text y={42} size={15} line={22} color="#66786d">
                  Sample testimonials for the prototype.
                </Text>
              </Box>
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
        <Box y={2564} width={1440} height={318} background="#102d25">
          <FooterLinks x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
          </Text>
        </Box>
      </Screen>
      <Screen width={390} height={2308} background="#f6f8f4">
        <MobileNavigation />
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
          <Box y={864} width={358} height={304}>
            <Box
              as={Card}
              width={173}
              height={304}
              background="#ffffff"
              radius={12}
              border="#dfe7de"
              href="/listings/iphone-13"
            >
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 70, background: "#e8f1e8", color: "#14533f" }}
              >
                Like new
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                iPhone 13 · 128GB
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 38,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhaka
              </Text>
              <Box x={9} y={251} width={157} height={44} background="#dfe7de" radius={8}>
                <span className="flex h-full items-center justify-center text-sm font-semibold" style={{ color: "#14533f" }}>
                  Details
                </span>
              </Box>
            </Box>
            <Box as={Card} x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-157} y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · MacBook Air M1" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                MacBook Air M1
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 56,000
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Dhanmondi
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
          <Box y={1186} width={358} height={304}>
            <Box as={Card} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box x={-314} y={-20} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Accent lounge chair" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 70, background: "#e8f1e8", color: "#14533f" }}
              >
                Like new
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Accent lounge chair
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 7,500
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Rajshahi
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
            <Box as={Card} x={185} width={173} height={304} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={9} y={9} width={157} height={118} radius={8} clip>
                <Box y={-177.99} width={471} height={315.99} clip>
                  <Photo src="/products.png" alt="Product image · Mirrorless camera" />
                </Box>
              </Box>
              <Badge
                className="status absolute"
                style={{ left: 9, top: 133, width: 50, background: "#e8f1e8", color: "#14533f" }}
              >
                Used
              </Badge>
              <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
                Mirrorless camera
              </Text>
              <Text x={9} y={194} size={19} line={28} weight={700} color="#14533f">
                ৳ 29,000
              </Text>
              <Text x={9} y={228} size={12} line={17} color="#66786d">
                Chattogram
              </Text>
              <Action x={9} y={251} width={157} height={44} background="#dfe7de" color="#14533f">
                Details
              </Action>
            </Box>
          </Box>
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
            <Box x={18} y={18} width={166} height={35} href="/">
              <Text size={24} line={35} weight={700} color="#ffffff">
                bechedaw
              </Text>
              <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
                .com
              </Text>
            </Box>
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

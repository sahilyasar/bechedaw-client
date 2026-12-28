import { Screen, Box, Text, Action, Field, Photo } from "@/components/market";
import { Navbar8, MobileNavigation5 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1080} background="#f6f8f4">
        <Navbar8 />
        <Box x={64} y={150} width={1312} height={790}>
          <Box width={1312} height={790}>
            <Box width={312} height={790} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={23} y={23} size={23} line={33} weight={700} color="#14533f">
                Bechedaw Assistant
              </Text>
              <Text x={23} y={74} size={15} line={22} color="#66786d">
                {"Find pre-owned products that match\nwhat you need."}
              </Text>
              <Action x={23} y={136} width={268} height={44} background="#14533f" color="#ffffff">
                + New conversation
              </Action>
              <Box x={23} y={198} width={268} height={1} background="#dfe7de"></Box>
              <Text x={23} y={217} size={15} line={22} weight={700} color="#182923">
                Recent chats
              </Text>
              <Text x={23} y={257} size={14} line={20} color="#66786d">
                Used phone under ৳40k
              </Text>
              <Text x={23} y={295} size={14} line={20} color="#66786d">
                Budget laptop for study
              </Text>
              <Text x={23} y={333} size={14} line={20} color="#66786d">
                How payment works
              </Text>
            </Box>
            <Box x={336} width={976} height={790} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={24} line={35} weight={700} color="#102d25">
                Shopping assistant
              </Text>
              <Box x={25} y={76} width={271} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Grounded in approved marketplace listings
                </Text>
              </Box>
              <Box x={25} y={121} width={660} height={55} background="#e8f1e8" radius={12}>
                <Text x={16} y={16} size={16} line={23} weight={500} color="#182923">
                  I need a used iPhone under ৳40,000 in Dhaka.
                </Text>
              </Box>
              <Box x={25} y={192} width={928} height={175} background="#f6f8f4" radius={12}>
                <Text x={16} y={16} size={16} line={23} color="#182923">
                  I found one matching approved listing in our sample marketplace.
                </Text>
                <Box x={16} y={51} width={896} height={108}>
                  <Box y={1} width={148} height={106} radius={8} clip>
                    <Box y={-21.47} width={444} height={297.87} clip>
                      <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                    </Box>
                  </Box>
                  <Box x={162} width={670} height={108}>
                    <Text size={18} line={26} weight={700} color="#182923">
                      iPhone 13 · 128GB
                    </Text>
                    <Text y={34} size={15} line={22} weight={500} color="#14533f">
                      Like new · Dhaka · ৳ 38,500
                    </Text>
                    <Action y={64} width={164} height={44} background="#dfe7de" color="#14533f" href="/listings/iphone-13">
                      View Details
                    </Action>
                  </Box>
                </Box>
              </Box>
              <Text x={25} y={383} size={14} line={20} color="#66786d">
                Try asking: “Find a laptop under ৳60,000” or “How do I become a seller?”
              </Text>
              <Box x={25} y={419} width={928} height={55} background="#ffffff" radius={10} border="#dfe7de">
                <Text x={11} y={16.5} size={15} line={22} color="#66786d">
                  Ask about products, condition, price or location…
                </Text>
                <Action x={783} y={5.5} width={125} height={44} background="#14533f" color="#ffffff" href="/assistant/error">
                  Send
                </Action>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
      <Screen width={390} height={860} background="#f6f8f4">
        <MobileNavigation5 />
        <Box x={16} y={138} width={358} height={677}>
          <Text size={27} line={39} weight={700} color="#102d25">
            Bechedaw Assistant
          </Text>
          <Text y={57} size={14} line={20} color="#66786d">
            Ask me to help find pre-owned goods.
          </Text>
          <Box y={95} width={358} height={50} background="#e8f1e8" radius={10}>
            <Text x={14} y={14} size={15} line={22} weight={500} color="#182923">
              Find an iPhone under ৳40k in Dhaka.
            </Text>
          </Box>
          <Box y={163} width={358} height={362} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={15} line={22} color="#182923">
              I found a matching approved listing.
            </Text>
            <Box x={15} y={49} width={330} height={172} radius={8} clip>
              <Box y={-80.04} width={990} height={664.18} clip>
                <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
              </Box>
            </Box>
            <Text x={15} y={233} size={18} line={26} weight={700} color="#182923">
              iPhone 13 · 128GB
            </Text>
            <Text x={15} y={271} size={14} line={20} color="#14533f">
              ৳ 38,500 · Dhaka · Like new
            </Text>
            <Action x={15} y={303} width={330} height={44} background="#dfe7de" color="#14533f" href="/listings/iphone-13">
              View details
            </Action>
          </Box>
          <Box y={543} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Message
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Message"
                placeholder="Ask the assistant…"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Action y={633} width={358} height={44} background="#14533f" color="#ffffff">
            Send
          </Action>
        </Box>
      </Screen>
    </>
  );
}

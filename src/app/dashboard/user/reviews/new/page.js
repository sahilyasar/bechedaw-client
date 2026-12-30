import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LabeledField, Screen, Box, Text, Action, Photo } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="My Orders" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Buyer  /  My Orders"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={145} height={42} href="/dashboard/user/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={10.5} y={9} size={14} line={20} weight={700} color="#14533f">
                  SY
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Sawda Yasar  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={600}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Leave a review
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Review your delivered order once.
            </Text>
          </Box>
          <Box as={Card} y={86} width={1120} height={514} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={25} y={25} width={1072} height={100}>
              <Box width={130} height={100} radius={8} clip>
                <Box y={-15.41} width={390} height={261.65} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13" />
                </Box>
              </Box>
              <Box x={146} y={21} width={700} height={58}>
                <Text size={23} line={33} weight={700} color="#182923">
                  iPhone 13 · 128GB
                </Text>
                <Text y={38} size={14} line={20} color="#66786d">
                  {"Seller: Tanvir Hasan  •  Delivered 24 Dec 2026"}
                </Text>
              </Box>
            </Box>
            <Text x={25} y={143} size={17} line={25} weight={700} color="#182923">
              Your rating
            </Text>
            <Text x={25} y={186} size={32} line={37} weight={700} heading color="#14533f">
              ★ ★ ★ ★ ★
            </Text>
            <LabeledField
              id="field-1"
              x={25}
              y={241}
              width={1072}
              label="Write a review"
              placeholder="Share your experience with this seller"
              multilineHeight={160}
            />
            <Action
              x={25}
              y={445}
              width={180}
              height={44}
              background="#14533f"
              color="#ffffff"
              href="/dashboard/user/reviews"
            >
              Submit review
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

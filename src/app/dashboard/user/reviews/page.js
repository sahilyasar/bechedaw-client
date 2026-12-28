import { Screen, Box, Text } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="My Reviews" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Buyer  /  My Reviews
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={145} height={42} href="/dashboard/user/menu">
            <Box y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <Text x={10.5} y={9} size={14} line={20} weight={700} color="#14533f">
                SY
              </Text>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              Sawda Yasar  ▾
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={349}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Reviews
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Reviews you have submitted for delivered orders.
            </Text>
          </Box>
          <Box y={86} width={1120} height={263} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Your reviews
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={213} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Seller
              </Text>
              <Text x={393} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Rating
              </Text>
              <Text x={548} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Review
              </Text>
              <Text x={868} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Date
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={205} height={19}>
                <Text size={13} line={19} color="#182923">
                  Accent chair
                </Text>
              </Box>
              <Box x={213} y={17.5} width={180} height={19}>
                <Text size={13} line={19} color="#182923">
                  Nabila S.
                </Text>
              </Box>
              <Box x={393} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  ★★★★★
                </Text>
              </Box>
              <Box x={548} y={17.5} width={320} height={19}>
                <Text size={13} line={19} color="#182923">
                  Exactly as described.
                </Text>
              </Box>
              <Box x={868} y={17.5} width={212} height={19}>
                <Text size={13} line={19} color="#182923">
                  24 Dec 2026
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={205} height={19}>
                <Text size={13} line={19} color="#182923">
                  Wireless headphones
                </Text>
              </Box>
              <Box x={213} y={17.5} width={180} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi Ahmed
                </Text>
              </Box>
              <Box x={393} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  ★★★★☆
                </Text>
              </Box>
              <Box x={548} y={17.5} width={320} height={19}>
                <Text size={13} line={19} color="#182923">
                  Good condition, smooth delivery.
                </Text>
              </Box>
              <Box x={868} y={17.5} width={212} height={19}>
                <Text size={13} line={19} color="#182923">
                  18 Dec 2026
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

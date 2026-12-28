import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Reviews" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Reviews
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={106} height={42} href="/dashboard/admin/menu">
            <Box y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <Text x={14} y={9} size={14} line={20} weight={700} color="#14533f">
                A
              </Text>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              Admin  ▾
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={485}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Manage Reviews
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Review buyer feedback and remove inappropriate reviews.
            </Text>
          </Box>
          <Box y={86} width={1120} height={48}>
            <Box y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={13}
                width={510}
                height={20}
                label="Search"
                placeholder="Search product, reviewer or seller"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Rating ▾
            </Action>
          </Box>
          <Box y={154} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Buyer reviews
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Reviewer
              </Text>
              <Text x={163} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={358} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Seller
              </Text>
              <Text x={506} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Rating
              </Text>
              <Text x={626} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Review
              </Text>
              <Text x={900} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  Ayesha R.
                </Text>
              </Box>
              <Box x={163} y={17.5} width={195} height={19}>
                <Text size={13} line={19} color="#182923">
                  Accent chair
                </Text>
              </Box>
              <Box x={358} y={17.5} width={148} height={19}>
                <Text size={13} line={19} color="#182923">
                  Nabila S.
                </Text>
              </Box>
              <Box x={506} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  ★★★★★
                </Text>
              </Box>
              <Box x={626} y={17.5} width={274} height={19}>
                <Text size={13} line={19} color="#182923">
                  Exactly as described.
                </Text>
              </Box>
              <Box x={900} y={17.5} width={172} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi A.
                </Text>
              </Box>
              <Box x={163} y={17.5} width={195} height={19}>
                <Text size={13} line={19} color="#182923">
                  MacBook Air
                </Text>
              </Box>
              <Box x={358} y={17.5} width={148} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir H.
                </Text>
              </Box>
              <Box x={506} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  ★★★★☆
                </Text>
              </Box>
              <Box x={626} y={17.5} width={274} height={19}>
                <Text size={13} line={19} color="#182923">
                  Good value.
                </Text>
              </Box>
              <Box x={900} y={17.5} width={172} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  Maliha S.
                </Text>
              </Box>
              <Box x={163} y={17.5} width={195} height={19}>
                <Text size={13} line={19} color="#182923">
                  Headphones
                </Text>
              </Box>
              <Box x={358} y={17.5} width={148} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi A.
                </Text>
              </Box>
              <Box x={506} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  ★☆☆☆☆
                </Text>
              </Box>
              <Box x={626} y={17.5} width={274} height={19}>
                <Text size={13} line={19} color="#182923">
                  Condition issue.
                </Text>
              </Box>
              <Box x={900} y={17.5} width={172} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View · Remove
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

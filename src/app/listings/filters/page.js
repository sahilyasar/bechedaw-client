import { Screen, Box, Text, Action, Field } from "@/components/market";
import { MobileNavigation4 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={390} height={792} background="#f6f8f4">
        <MobileNavigation4 />
        <Box x={16} y={138} width={358} height={606}>
          <Text size={28} line={32} weight={700} heading color="#102d25">
            Filters
          </Text>
          <Text y={50} size={16} line={23} weight={700} color="#182923">
            Category
          </Text>
          <Box y={91} width={358} height={29}>
            <Box width={99} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                All categories
              </Text>
            </Box>
            <Box x={105} width={86} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Electronics
              </Text>
            </Box>
            <Box x={197} width={74} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Furniture
              </Text>
            </Box>
          </Box>
          <Box y={138} width={358} height={29}>
            <Box width={69} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Vehicles
              </Text>
            </Box>
            <Box x={75} width={55} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Books
              </Text>
            </Box>
            <Box x={136} width={65} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Fashion
              </Text>
            </Box>
          </Box>
          <Text y={185} size={16} line={23} weight={700} color="#182923">
            Condition
          </Text>
          <Box y={226} width={358} height={29}>
            <Box width={46} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                New
              </Text>
            </Box>
            <Box x={52} width={70} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Like new
              </Text>
            </Box>
            <Box x={128} width={50} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Used
              </Text>
            </Box>
          </Box>
          <Box y={273} width={358} height={29}>
            <Box width={91} height={29} background="#f6f8f4" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#66786d">
                Refurbished
              </Text>
            </Box>
          </Box>
          <Box y={320} width={358} height={72}>
            <Box width={174} height={72}>
              <Text size={13} line={19} weight={600} color="#182923">
                Minimum price
              </Text>
              <Box y={26} width={174} height={46} background="#ffffff" radius={8} border="#dfe7de">
                <Field
                  x={13}
                  y={1}
                  width={150}
                  height={44}
                  label="Minimum price"
                  placeholder="৳ 0"
                  size={14}
                  color="#182923"
                />
              </Box>
            </Box>
            <Box x={184} width={174} height={72}>
              <Text size={13} line={19} weight={600} color="#182923">
                Maximum price
              </Text>
              <Box y={26} width={174} height={46} background="#ffffff" radius={8} border="#dfe7de">
                <Field
                  x={13}
                  y={1}
                  width={150}
                  height={44}
                  label="Maximum price"
                  placeholder="৳ 60,000"
                  size={14}
                  color="#182923"
                />
              </Box>
            </Box>
          </Box>
          <Box y={410} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Location
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Location"
                placeholder="All locations ▾"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Action y={500} width={358} height={44} background="#14533f" color="#ffffff" href="/listings">
            Apply filters
          </Action>
          <Action y={562} width={358} height={44} background="#dfe7de" color="#14533f" href="/listings">
            Reset filters
          </Action>
        </Box>
      </Screen>
    </>
  );
}

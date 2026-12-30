import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Screen, Box, Text } from "@/components/market";
import { Navbar13 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Navbar13 />
        <Box x={64} y={150} width={1312} height={524}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Explore pre-owned goods
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Loading marketplace listings…
            </Text>
          </Box>
          <Box y={94} width={1312} height={430}>
            <Box as={Card} y={8} width={310} height={414} background="#ffffff" radius={12} border="#dfe7de">
              <Box as={Skeleton} x={13} y={13} width={284} height={196} background="#dfe7de" radius={10}></Box>
              <Box as={Skeleton} x={13} y={221} width={230} height={18} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={251} width={270} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={276} width={122} height={25} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={313} width={170} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={338} width={284} height={44} background="#dfe7de" radius={8}></Box>
            </Box>
            <Box as={Card} x={334} y={8} width={310} height={414} background="#ffffff" radius={12} border="#dfe7de">
              <Box as={Skeleton} x={13} y={13} width={284} height={196} background="#dfe7de" radius={10}></Box>
              <Box as={Skeleton} x={13} y={221} width={230} height={18} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={251} width={270} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={276} width={122} height={25} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={313} width={170} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={338} width={284} height={44} background="#dfe7de" radius={8}></Box>
            </Box>
            <Box as={Card} x={668} y={8} width={310} height={414} background="#ffffff" radius={12} border="#dfe7de">
              <Box as={Skeleton} x={13} y={13} width={284} height={196} background="#dfe7de" radius={10}></Box>
              <Box as={Skeleton} x={13} y={221} width={230} height={18} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={251} width={270} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={276} width={122} height={25} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={313} width={170} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={338} width={284} height={44} background="#dfe7de" radius={8}></Box>
            </Box>
            <Box as={Card} x={1002} y={8} width={310} height={414} background="#ffffff" radius={12} border="#dfe7de">
              <Box as={Skeleton} x={13} y={13} width={284} height={196} background="#dfe7de" radius={10}></Box>
              <Box as={Skeleton} x={13} y={221} width={230} height={18} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={251} width={270} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={276} width={122} height={25} background="#dfe7de" radius={5}></Box>
              <Box as={Skeleton} x={13} y={313} width={170} height={13} background="#eef3ec" radius={5}></Box>
              <Box as={Skeleton} x={13} y={338} width={284} height={44} background="#dfe7de" radius={8}></Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Sellers" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Sellers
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
        <Box x={284} y={104} width={1120} height={553}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Manage Sellers
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Review verification requests and manage approved sellers.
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
                placeholder="Search seller or business"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Seller status ▾
            </Action>
          </Box>
          <Box y={154} width={1120} height={399} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Seller accounts
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Seller
              </Text>
              <Text x={190} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Business
              </Text>
              <Text x={444} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Sales
              </Text>
              <Text x={529} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Seller status
              </Text>
              <Text x={684} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Joined
              </Text>
              <Text x={809} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={182} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir Hasan
                </Text>
              </Box>
              <Box x={190} y={17.5} width={254} height={19}>
                <Text size={13} line={19} color="#182923">
                  {"Tanvir's Secondhand"}
                </Text>
              </Box>
              <Box x={444} y={17.5} width={85} height={19}>
                <Text size={13} line={19} color="#182923">
                  8
                </Text>
              </Box>
              <Box x={529} y={12.5} width={155} height={29}>
                <Box width={77} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Approved
                  </Text>
                </Box>
              </Box>
              <Box x={684} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  12 Dec
                </Text>
              </Box>
              <Box x={809} y={17.5} width={263} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View · Suspend
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={182} height={19}>
                <Text size={13} line={19} color="#182923">
                  Ayesha Rahman
                </Text>
              </Box>
              <Box x={190} y={17.5} width={254} height={19}>
                <Text size={13} line={19} color="#182923">
                  {"Ayesha's Preloved Finds"}
                </Text>
              </Box>
              <Box x={444} y={17.5} width={85} height={19}>
                <Text size={13} line={19} color="#182923">
                  0
                </Text>
              </Box>
              <Box x={529} y={12.5} width={155} height={29}>
                <Box width={67} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Pending
                  </Text>
                </Box>
              </Box>
              <Box x={684} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  26 Dec
                </Text>
              </Box>
              <Box x={809} y={17.5} width={263} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/sellers/review">
                  Review
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={182} height={19}>
                <Text size={13} line={19} color="#182923">
                  Nabila S.
                </Text>
              </Box>
              <Box x={190} y={17.5} width={254} height={19}>
                <Text size={13} line={19} color="#182923">
                  Nabila Home Finds
                </Text>
              </Box>
              <Box x={444} y={17.5} width={85} height={19}>
                <Text size={13} line={19} color="#182923">
                  4
                </Text>
              </Box>
              <Box x={529} y={12.5} width={155} height={29}>
                <Box width={77} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Approved
                  </Text>
                </Box>
              </Box>
              <Box x={684} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  15 Dec
                </Text>
              </Box>
              <Box x={809} y={17.5} width={263} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View
                </Text>
              </Box>
            </Box>
            <Box x={21} y={324} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={182} height={19}>
                <Text size={13} line={19} color="#182923">
                  Sami H.
                </Text>
              </Box>
              <Box x={190} y={17.5} width={254} height={19}>
                <Text size={13} line={19} color="#182923">
                  Sami Gadget Shop
                </Text>
              </Box>
              <Box x={444} y={17.5} width={85} height={19}>
                <Text size={13} line={19} color="#182923">
                  0
                </Text>
              </Box>
              <Box x={529} y={12.5} width={155} height={29}>
                <Box width={72} height={29} background="#fce8e7" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
                    Rejected
                  </Text>
                </Box>
              </Box>
              <Box x={684} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  19 Dec
                </Text>
              </Box>
              <Box x={809} y={17.5} width={263} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
      <Screen width={390} height={1000} background="#f6f8f4">
        <Box width={390} height={62} background="#102d25">
          <Box x={14} y={13.5} width={166} height={35} href="/">
            <Text size={24} line={35} weight={700} color="#ffffff">
              bechedaw
            </Text>
            <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
              .com
            </Text>
          </Box>
          <Action x={260} y={18} width={111} height={26} background="#dfe7de" color="#14533f" href="/menu">
            Menu ☰
          </Action>
        </Box>
        <Box x={16} y={92} width={358} height={656}>
          <Box width={58} height={29} background="#e8f1e8" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
              Admin
            </Text>
          </Box>
          <Text y={36} size={27} line={39} weight={700} color="#102d25">
            Manage sellers
          </Text>
          <Box y={82} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Total sellers
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              182
            </Text>
          </Box>
          <Box y={181} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Pending applications
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              24
            </Text>
          </Box>
          <Text y={280} size={21} line={30} weight={700} color="#182923">
            Recent activity
          </Text>
          <Box y={317} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              {"Ayesha's Preloved Finds"}
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              Submitted 26 Dec 2026
            </Text>
            <Box x={15} y={71} width={67} height={29} background="#fff0c9" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                Pending
              </Text>
            </Box>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
          <Box y={490} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              {"Tanvir's Secondhand"}
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              8 sales
            </Text>
            <Box x={15} y={71} width={77} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                Approved
              </Text>
            </Box>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

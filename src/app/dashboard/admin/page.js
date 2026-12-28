import { Screen, Box, Text } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1567} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Overview" height={1567} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Overview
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
        <Box x={284} y={104} width={1120} height={1423}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Overview
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Monitor marketplace performance and pending approvals.
            </Text>
          </Box>
          <Box y={86} width={1120} height={130}>
            <Box width={211.2} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total users
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                1,248
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Registered accounts
              </Text>
            </Box>
            <Box x={227.2} width={211.2} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total sellers
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                182
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                24 pending
              </Text>
            </Box>
            <Box x={454.4} width={211.2} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total listings
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                456
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                78 pending
              </Text>
            </Box>
            <Box x={681.6} width={211.2} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total orders
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                320
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                All statuses
              </Text>
            </Box>
            <Box x={908.8} width={211.2} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total revenue
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 4.8L
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Verified payments
              </Text>
            </Box>
          </Box>
          <Box y={236} width={1120} height={288}>
            <Box width={686} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Monthly orders
              </Text>
              <Text x={19} y={60} size={13} line={19} color="#66786d">
                Illustrative monthly data
              </Text>
              <Box x={19} y={91} width={650} height={190}>
                <Box x={12} y={98.45} width={94.33} height={46.55} background="#ddefc5" radius={5}></Box>
                <Text x={51.1} y={154} size={12} line={17} weight={500} color="#66786d">
                  Jul
                </Text>
                <Box x={118.33} y={79.83} width={94.33} height={65.17} background="#ddefc5" radius={5}></Box>
                <Text x={154.51} y={154} size={12} line={17} weight={500} color="#66786d">
                  Aug
                </Text>
                <Box x={224.67} y={61.21} width={94.33} height={83.79} background="#ddefc5" radius={5}></Box>
                <Text x={261.02} y={154} size={12} line={17} weight={500} color="#66786d">
                  Sep
                </Text>
                <Box x={331} y={70.52} width={94.33} height={74.48} background="#ddefc5" radius={5}></Box>
                <Text x={367.66} y={154} size={12} line={17} weight={500} color="#66786d">
                  Oct
                </Text>
                <Box x={437.33} y={40.26} width={94.33} height={104.74} background="#ddefc5" radius={5}></Box>
                <Text x={473.54} y={154} size={12} line={17} weight={500} color="#66786d">
                  Nov
                </Text>
                <Box x={543.67} y={10} width={94.33} height={135} background="#14533f" radius={5}></Box>
                <Text x={579.75} y={154} size={12} line={17} weight={500} color="#66786d">
                  Dec
                </Text>
              </Box>
            </Box>
            <Box x={702} width={418} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Listings by status
              </Text>
              <Box x={19} y={62} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Active
                </Text>
                <Text x={341.23} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  290
                </Text>
              </Box>
              <Box x={19} y={99} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={244.48} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={122} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Pending
                </Text>
                <Text x={351.72} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  78
                </Text>
              </Box>
              <Box x={19} y={159} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={64.94} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={182} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Sold
                </Text>
                <Text x={350.28} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  88
                </Text>
              </Box>
              <Box x={19} y={219} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={72.58} height={9} background="#14533f" radius={5}></Box>
              </Box>
            </Box>
          </Box>
          <Box y={544} width={1120} height={288}>
            <Box width={542} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Monthly revenue
              </Text>
              <Text x={19} y={60} size={13} line={19} color="#66786d">
                Illustrative monthly data
              </Text>
              <Box x={19} y={91} width={506} height={190}>
                <Box x={12} y={108.18} width={70.33} height={36.82} background="#ddefc5" radius={5}></Box>
                <Text x={39.1} y={154} size={12} line={17} weight={500} color="#66786d">
                  Jul
                </Text>
                <Box x={94.33} y={83.64} width={70.33} height={61.36} background="#ddefc5" radius={5}></Box>
                <Text x={118.51} y={154} size={12} line={17} weight={500} color="#66786d">
                  Aug
                </Text>
                <Box x={176.67} y={100.82} width={70.33} height={44.18} background="#ddefc5" radius={5}></Box>
                <Text x={201.02} y={154} size={12} line={17} weight={500} color="#66786d">
                  Sep
                </Text>
                <Box x={259} y={39.45} width={70.33} height={105.55} background="#ddefc5" radius={5}></Box>
                <Text x={283.66} y={154} size={12} line={17} weight={500} color="#66786d">
                  Oct
                </Text>
                <Box x={341.33} y={66.45} width={70.33} height={78.55} background="#ddefc5" radius={5}></Box>
                <Text x={365.54} y={154} size={12} line={17} weight={500} color="#66786d">
                  Nov
                </Text>
                <Box x={423.67} y={10} width={70.33} height={135} background="#14533f" radius={5}></Box>
                <Text x={447.75} y={154} size={12} line={17} weight={500} color="#66786d">
                  Dec
                </Text>
              </Box>
            </Box>
            <Box x={558} width={562} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Popular categories
              </Text>
              <Text x={19} y={60} size={13} line={19} color="#66786d">
                Illustrative monthly data
              </Text>
              <Box x={19} y={91} width={526} height={190}>
                <Box x={12} y={10} width={90.8} height={135} background="#ddefc5" radius={5}></Box>
                <Text x={43.96} y={154} size={12} line={17} weight={500} color="#66786d">
                  Tech
                </Text>
                <Box x={114.8} y={64.94} width={90.8} height={80.06} background="#ddefc5" radius={5}></Box>
                <Text x={143.56} y={154} size={12} line={17} weight={500} color="#66786d">
                  Home
                </Text>
                <Box x={217.6} y={79.07} width={90.8} height={65.93} background="#ddefc5" radius={5}></Box>
                <Text x={239.28} y={154} size={12} line={17} weight={500} color="#66786d">
                  Vehicles
                </Text>
                <Box x={320.4} y={102.62} width={90.8} height={42.38} background="#ddefc5" radius={5}></Box>
                <Text x={348.82} y={154} size={12} line={17} weight={500} color="#66786d">
                  Books
                </Text>
                <Box x={423.2} y={115.17} width={90.8} height={29.83} background="#14533f" radius={5}></Box>
                <Text x={446.93} y={154} size={12} line={17} weight={500} color="#66786d">
                  Fashion
                </Text>
              </Box>
            </Box>
          </Box>
          <Box y={852} width={1120} height={263} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Pending approvals
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Type
              </Text>
              <Text x={168} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Name / listing
              </Text>
              <Text x={538} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Submitted
              </Text>
              <Text x={708} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
              <Text x={888} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={160} height={19}>
                <Text size={13} line={19} color="#182923">
                  Seller
                </Text>
              </Box>
              <Box x={168} y={17.5} width={370} height={19}>
                <Text size={13} line={19} color="#182923">
                  {"Ayesha's Preloved Finds"}
                </Text>
              </Box>
              <Box x={538} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  26 Dec
                </Text>
              </Box>
              <Box x={708} y={12.5} width={180} height={29}>
                <Box width={67} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Pending
                  </Text>
                </Box>
              </Box>
              <Box x={888} y={17.5} width={184} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/sellers/review">
                  Review
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={160} height={19}>
                <Text size={13} line={19} color="#182923">
                  Listing
                </Text>
              </Box>
              <Box x={168} y={17.5} width={370} height={19}>
                <Text size={13} line={19} color="#182923">
                  Mirrorless camera
                </Text>
              </Box>
              <Box x={538} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  26 Dec
                </Text>
              </Box>
              <Box x={708} y={12.5} width={180} height={29}>
                <Box width={67} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Pending
                  </Text>
                </Box>
              </Box>
              <Box x={888} y={17.5} width={184} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/listings/review">
                  Review
                </Text>
              </Box>
            </Box>
          </Box>
          <Box y={1135} width={1120} height={288}>
            <Box width={686} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Seller application approvals
              </Text>
              <Text x={19} y={60} size={13} line={19} color="#66786d">
                Illustrative monthly data
              </Text>
              <Box x={19} y={91} width={650} height={190}>
                <Box x={12} y={111.25} width={94.33} height={33.75} background="#ddefc5" radius={5}></Box>
                <Text x={51.1} y={154} size={12} line={17} weight={500} color="#66786d">
                  Jul
                </Text>
                <Box x={118.33} y={91} width={94.33} height={54} background="#ddefc5" radius={5}></Box>
                <Text x={154.51} y={154} size={12} line={17} weight={500} color="#66786d">
                  Aug
                </Text>
                <Box x={224.67} y={70.75} width={94.33} height={74.25} background="#ddefc5" radius={5}></Box>
                <Text x={261.02} y={154} size={12} line={17} weight={500} color="#66786d">
                  Sep
                </Text>
                <Box x={331} y={50.5} width={94.33} height={94.5} background="#ddefc5" radius={5}></Box>
                <Text x={367.66} y={154} size={12} line={17} weight={500} color="#66786d">
                  Oct
                </Text>
                <Box x={437.33} y={57.25} width={94.33} height={87.75} background="#ddefc5" radius={5}></Box>
                <Text x={473.54} y={154} size={12} line={17} weight={500} color="#66786d">
                  Nov
                </Text>
                <Box x={543.67} y={10} width={94.33} height={135} background="#14533f" radius={5}></Box>
                <Text x={579.75} y={154} size={12} line={17} weight={500} color="#66786d">
                  Dec
                </Text>
              </Box>
            </Box>
            <Box x={702} width={418} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Application status
              </Text>
              <Box x={19} y={62} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Approved
                </Text>
                <Text x={345.33} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  158
                </Text>
              </Box>
              <Box x={19} y={99} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={301.78} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={122} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Pending
                </Text>
                <Text x={350.91} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  24
                </Text>
              </Box>
              <Box x={19} y={159} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={61.12} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={182} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Rejected
                </Text>
                <Text x={353.04} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  10
                </Text>
              </Box>
              <Box x={19} y={219} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={19.1} height={9} background="#14533f" radius={5}></Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

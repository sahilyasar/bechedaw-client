import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="Overview" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Seller  /  Overview
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={149} height={42} href="/dashboard/seller/menu">
            <Box y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <Text x={9.5} y={9} size={14} line={20} weight={700} color="#14533f">
                TH
              </Text>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              Tanvir Hasan  ▾
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={890}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Overview
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              {"Welcome back, Tanvir. Here's your store's activity."}
            </Text>
          </Box>
          <Box y={86} width={1120} height={130}>
            <Box width={268} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total listings
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                12
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                8 active · 3 pending · 1 sold
              </Text>
            </Box>
            <Box x={284} width={268} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Orders received
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                8
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                3 awaiting shipment
              </Text>
            </Box>
            <Box x={568} width={268} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Sales revenue
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 92,400
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Paid transactions
              </Text>
            </Box>
            <Box x={852} width={268} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Pending shipments
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                3
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Ready to dispatch
              </Text>
            </Box>
          </Box>
          <Box y={236} width={1120} height={288}>
            <Box width={686} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Monthly sales revenue
              </Text>
              <Text x={19} y={60} size={13} line={19} color="#66786d">
                Illustrative monthly data
              </Text>
              <Box x={19} y={91} width={650} height={190}>
                <Box x={12} y={115} width={94.33} height={30} background="#ddefc5" radius={5}></Box>
                <Text x={51.1} y={154} size={12} line={17} weight={500} color="#66786d">
                  Jul
                </Text>
                <Box x={118.33} y={79} width={94.33} height={66} background="#ddefc5" radius={5}></Box>
                <Text x={154.51} y={154} size={12} line={17} weight={500} color="#66786d">
                  Aug
                </Text>
                <Box x={224.67} y={91} width={94.33} height={54} background="#ddefc5" radius={5}></Box>
                <Text x={261.02} y={154} size={12} line={17} weight={500} color="#66786d">
                  Sep
                </Text>
                <Box x={331} y={55} width={94.33} height={90} background="#ddefc5" radius={5}></Box>
                <Text x={367.66} y={154} size={12} line={17} weight={500} color="#66786d">
                  Oct
                </Text>
                <Box x={437.33} y={70} width={94.33} height={75} background="#ddefc5" radius={5}></Box>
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
                Listing status
              </Text>
              <Box x={19} y={62} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Active
                </Text>
                <Text x={359.14} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  8
                </Text>
              </Box>
              <Box x={19} y={99} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={255.94} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={122} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Pending
                </Text>
                <Text x={359.56} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  3
                </Text>
              </Box>
              <Box x={19} y={159} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={95.5} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={182} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Sold
                </Text>
                <Text x={362.9} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  1
                </Text>
              </Box>
              <Box x={19} y={219} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={30.56} height={9} background="#14533f" radius={5}></Box>
              </Box>
            </Box>
          </Box>
          <Box y={544} width={1120} height={346} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={44}>
              <Text y={7.5} size={20} line={29} weight={700} color="#182923">
                Recent sales
              </Text>
              <Action x={846} width={216} height={44} background="#dfe7de" color="#14533f" href="/dashboard/seller/sales">
                View all sales
              </Action>
            </Box>
            <Box x={21} y={79} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Order ID
              </Text>
              <Text x={146} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Buyer
              </Text>
              <Text x={368} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={588} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Amount
              </Text>
              <Text x={748} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
              <Text x={908} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={135} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={138} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1048
                </Text>
              </Box>
              <Box x={146} y={17.5} width={222} height={19}>
                <Text size={13} line={19} color="#182923">
                  Ayesha Rahman
                </Text>
              </Box>
              <Box x={368} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  iPhone 13
                </Text>
              </Box>
              <Box x={588} y={17.5} width={160} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 38,500
                </Text>
              </Box>
              <Box x={748} y={12.5} width={160} height={29}>
                <Box width={68} height={29} background="#e5eefa" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#315e9a">
                    Shipped
                  </Text>
                </Box>
              </Box>
              <Box x={908} y={17.5} width={144} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/seller/sales/1046">
                  View sale
                </Text>
              </Box>
            </Box>
            <Box x={21} y={203} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={138} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1046
                </Text>
              </Box>
              <Box x={146} y={17.5} width={222} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi Ahmed
                </Text>
              </Box>
              <Box x={368} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  MacBook Air
                </Text>
              </Box>
              <Box x={588} y={17.5} width={160} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 56,000
                </Text>
              </Box>
              <Box x={748} y={12.5} width={160} height={29}>
                <Box width={82} height={29} background="#e5eefa" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#315e9a">
                    Confirmed
                  </Text>
                </Box>
              </Box>
              <Box x={908} y={17.5} width={144} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View sale
                </Text>
              </Box>
            </Box>
            <Box x={21} y={271} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={138} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1029
                </Text>
              </Box>
              <Box x={146} y={17.5} width={222} height={19}>
                <Text size={13} line={19} color="#182923">
                  Maliha S.
                </Text>
              </Box>
              <Box x={368} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Camera
                </Text>
              </Box>
              <Box x={588} y={17.5} width={160} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 29,000
                </Text>
              </Box>
              <Box x={748} y={12.5} width={160} height={29}>
                <Box width={75} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Delivered
                  </Text>
                </Box>
              </Box>
              <Box x={908} y={17.5} width={144} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View sale
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

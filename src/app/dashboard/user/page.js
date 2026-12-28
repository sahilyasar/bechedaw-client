import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1141} background="#f6f8f4">
        <Sidebar role="BUYER" active="Overview" height={1141} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Buyer  /  Overview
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
        <Box x={284} y={104} width={1120} height={997}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Overview
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              {"Welcome back, Ayesha. Here's what's happening with your account."}
            </Text>
          </Box>
          <Box y={86} width={1120} height={130}>
            <Box width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total orders
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                4
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                2 completed
              </Text>
            </Box>
            <Box x={378.67} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total spent
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 50,200
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Verified payments
              </Text>
            </Box>
            <Box x={757.33} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Wishlist
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                3
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Saved listings
              </Text>
            </Box>
          </Box>
          <Box y={236} width={1120} height={288}>
            <Box width={686} height={288} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
                Purchases over time
              </Text>
              <Text x={19} y={60} size={13} line={19} color="#66786d">
                Illustrative monthly data
              </Text>
              <Box x={19} y={91} width={650} height={190}>
                <Box x={12} y={111.25} width={94.33} height={33.75} background="#ddefc5" radius={5}></Box>
                <Text x={51.1} y={154} size={12} line={17} weight={500} color="#66786d">
                  Jul
                </Text>
                <Box x={118.33} y={77.5} width={94.33} height={67.5} background="#ddefc5" radius={5}></Box>
                <Text x={154.51} y={154} size={12} line={17} weight={500} color="#66786d">
                  Aug
                </Text>
                <Box x={224.67} y={111.25} width={94.33} height={33.75} background="#ddefc5" radius={5}></Box>
                <Text x={261.02} y={154} size={12} line={17} weight={500} color="#66786d">
                  Sep
                </Text>
                <Box x={331} y={43.75} width={94.33} height={101.25} background="#ddefc5" radius={5}></Box>
                <Text x={367.66} y={154} size={12} line={17} weight={500} color="#66786d">
                  Oct
                </Text>
                <Box x={437.33} y={77.5} width={94.33} height={67.5} background="#ddefc5" radius={5}></Box>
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
                Order status
              </Text>
              <Box x={19} y={62} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Delivered
                </Text>
                <Text x={359.92} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  2
                </Text>
              </Box>
              <Box x={19} y={99} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={191} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={122} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Shipped
                </Text>
                <Text x={362.9} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  1
                </Text>
              </Box>
              <Box x={19} y={159} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={95.5} height={9} background="#14533f" radius={5}></Box>
              </Box>
              <Box x={19} y={182} width={382} height={23}>
                <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
                  Pending
                </Text>
                <Text x={362.9} y={1.5} size={14} line={20} weight={700} color="#14533f">
                  1
                </Text>
              </Box>
              <Box x={19} y={219} width={382} height={9} background="#eef3ec" radius={5}>
                <Box width={95.5} height={9} background="#14533f" radius={5}></Box>
              </Box>
            </Box>
          </Box>
          <Box y={544} width={1120} height={346} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={44}>
              <Text y={7.5} size={20} line={29} weight={700} color="#182923">
                Recent orders
              </Text>
              <Action x={846} width={216} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user/orders">
                View all orders
              </Action>
            </Box>
            <Box x={21} y={79} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Order ID
              </Text>
              <Text x={153} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={389} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Amount
              </Text>
              <Text x={554} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Payment
              </Text>
              <Text x={694} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Order status
              </Text>
              <Text x={858} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={135} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1048
                </Text>
              </Box>
              <Box x={153} y={17.5} width={236} height={19}>
                <Text size={13} line={19} color="#182923">
                  iPhone 13
                </Text>
              </Box>
              <Box x={389} y={17.5} width={165} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 38,500
                </Text>
              </Box>
              <Box x={554} y={12.5} width={140} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
              <Box x={694} y={12.5} width={164} height={29}>
                <Box width={68} height={29} background="#e5eefa" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#315e9a">
                    Shipped
                  </Text>
                </Box>
              </Box>
              <Box x={858} y={17.5} width={194} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View order
                </Text>
              </Box>
            </Box>
            <Box x={21} y={203} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1031
                </Text>
              </Box>
              <Box x={153} y={17.5} width={236} height={19}>
                <Text size={13} line={19} color="#182923">
                  Accent chair
                </Text>
              </Box>
              <Box x={389} y={17.5} width={165} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 7,500
                </Text>
              </Box>
              <Box x={554} y={12.5} width={140} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
              <Box x={694} y={12.5} width={164} height={29}>
                <Box width={75} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Delivered
                  </Text>
                </Box>
              </Box>
              <Box x={858} y={17.5} width={194} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View order
                </Text>
              </Box>
            </Box>
            <Box x={21} y={271} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1019
                </Text>
              </Box>
              <Box x={153} y={17.5} width={236} height={19}>
                <Text size={13} line={19} color="#182923">
                  Wireless headphones
                </Text>
              </Box>
              <Box x={389} y={17.5} width={165} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 4,200
                </Text>
              </Box>
              <Box x={554} y={12.5} width={140} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
              <Box x={694} y={12.5} width={164} height={29}>
                <Box width={75} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Delivered
                  </Text>
                </Box>
              </Box>
              <Box x={858} y={17.5} width={194} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View order
                </Text>
              </Box>
            </Box>
          </Box>
          <Box y={910} width={1120} height={87} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={17} y={17} size={17} line={25} weight={700} color="#182923">
              Recent review
            </Text>
            <Text x={17} y={50} size={14} line={20} weight={500} color="#14533f">
              ★★★★★   Accent lounge chair · “Exactly as described.”
            </Text>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

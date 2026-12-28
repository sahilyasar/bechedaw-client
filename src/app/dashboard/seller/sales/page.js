import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="My Sales" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Seller  /  My Sales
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
        <Box x={284} y={104} width={1120} height={485}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Sales
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Manage incoming orders and delivery progress.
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
                placeholder="Search order ID or buyer"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              All order statuses ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Payment status ▾
            </Action>
          </Box>
          <Box y={154} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Received sales
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Order ID
              </Text>
              <Text x={134} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Buyer
              </Text>
              <Text x={304} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={478} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Amount
              </Text>
              <Text x={623} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Payment
              </Text>
              <Text x={748} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
              <Text x={908} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={126} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1048
                </Text>
              </Box>
              <Box x={134} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  Ayesha Rahman
                </Text>
              </Box>
              <Box x={304} y={17.5} width={174} height={19}>
                <Text size={13} line={19} color="#182923">
                  iPhone 13
                </Text>
              </Box>
              <Box x={478} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 38,500
                </Text>
              </Box>
              <Box x={623} y={12.5} width={125} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
              <Box x={748} y={12.5} width={160} height={29}>
                <Box width={68} height={29} background="#e5eefa" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#315e9a">
                    Shipped
                  </Text>
                </Box>
              </Box>
              <Box x={908} y={17.5} width={164} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/seller/sales/1046">
                  View sale
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={126} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1046
                </Text>
              </Box>
              <Box x={134} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi Ahmed
                </Text>
              </Box>
              <Box x={304} y={17.5} width={174} height={19}>
                <Text size={13} line={19} color="#182923">
                  MacBook Air
                </Text>
              </Box>
              <Box x={478} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 56,000
                </Text>
              </Box>
              <Box x={623} y={12.5} width={125} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
              <Box x={748} y={12.5} width={160} height={29}>
                <Box width={82} height={29} background="#e5eefa" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#315e9a">
                    Confirmed
                  </Text>
                </Box>
              </Box>
              <Box x={908} y={17.5} width={164} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/seller/sales/1046">
                  Mark shipped
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={126} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1029
                </Text>
              </Box>
              <Box x={134} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  Maliha S.
                </Text>
              </Box>
              <Box x={304} y={17.5} width={174} height={19}>
                <Text size={13} line={19} color="#182923">
                  Camera
                </Text>
              </Box>
              <Box x={478} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 29,000
                </Text>
              </Box>
              <Box x={623} y={12.5} width={125} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
              <Box x={748} y={12.5} width={160} height={29}>
                <Box width={75} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Delivered
                  </Text>
                </Box>
              </Box>
              <Box x={908} y={17.5} width={164} height={19}>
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

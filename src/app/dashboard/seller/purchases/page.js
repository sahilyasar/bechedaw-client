import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="My Purchases" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Seller  /  My Purchases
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
        <Box x={284} y={104} width={1120} height={417}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Purchases
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Manage products you purchased as a buyer.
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
                placeholder="Search order ID or item"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              All statuses ▾
            </Action>
          </Box>
          <Box y={154} width={1120} height={263} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                My purchase orders
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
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
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1039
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
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/user/orders/1048">
                  View order
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1020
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
        </Box>
      </Screen>
    </>
  );
}

import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="My Orders" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Buyer  /  My Orders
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
        <Box x={284} y={104} width={1120} height={725}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Orders
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Track your purchases, payments, delivery status and reviews.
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
                placeholder="Search order ID or product"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              All orders ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Payment status ▾
            </Action>
          </Box>
          <Box y={154} width={1120} height={399} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Your orders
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
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/user/orders/1048">
                  View order
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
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
            <Box x={21} y={256} width={1080} height={54} radius={4}>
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
            <Box x={21} y={324} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1008
                </Text>
              </Box>
              <Box x={153} y={17.5} width={236} height={19}>
                <Text size={13} line={19} color="#182923">
                  City bicycle
                </Text>
              </Box>
              <Box x={389} y={17.5} width={165} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 12,500
                </Text>
              </Box>
              <Box x={554} y={12.5} width={140} height={29}>
                <Box width={61} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Unpaid
                  </Text>
                </Box>
              </Box>
              <Box x={694} y={12.5} width={164} height={29}>
                <Box width={67} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Pending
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
          <Box y={573} width={1120} height={152} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={19} y={19} size={18} line={26} weight={700} color="#102d25">
              Need help with an order?
            </Text>
            <Text x={19} y={57} size={14} line={20} color="#66786d">
              Open the order details to see shipping progress or contact support.
            </Text>
            <Action x={19} y={89} width={180} height={44} background="#dfe7de" color="#14533f" href="/contact">
              Contact support
            </Action>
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
          <Action x={260} y={17} width={111} height={28} background="#dfe7de" color="#14533f" href="/menu">
            Menu ☰
          </Action>
        </Box>
        <Box x={16} y={92} width={358} height={656}>
          <Box width={54} height={29} background="#e8f1e8" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
              Buyer
            </Text>
          </Box>
          <Text y={36} size={27} line={39} weight={700} color="#102d25">
            My orders
          </Text>
          <Box y={82} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Total orders
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              4
            </Text>
          </Box>
          <Box y={181} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Total spent
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              ৳ 50,200
            </Text>
          </Box>
          <Text y={280} size={21} line={30} weight={700} color="#182923">
            Recent activity
          </Text>
          <Box y={317} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              #BD-1048 · iPhone 13
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              ৳ 38,500 · Paid
            </Text>
            <Box x={15} y={71} width={68} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                Shipped
              </Text>
            </Box>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
          <Box y={490} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              #BD-1031 · Accent chair
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              ৳ 7,500 · Paid
            </Text>
            <Box x={15} y={71} width={75} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                Delivered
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

import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Users" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Users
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
        <Box x={284} y={104} width={1120} height={662}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              User details · Ayesha Rahman
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Inspect user information, order history and account status.
            </Text>
          </Box>
          <Box y={86} width={1120} height={225} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={25} y={25} size={26} line={38} weight={700} color="#182923">
              Ayesha Rahman
            </Text>
            <Text x={25} y={77} size={15} line={22} color="#66786d">
              ayesha@example.com  •  Joined 12 Dec 2026
            </Text>
            <Box x={25} y={113} width={58} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                Active
              </Text>
            </Box>
            <Box x={25} y={156} width={1072} height={44}>
              <Action width={180} height={44} background="#14533f" color="#ffffff" href="/dashboard/admin/sellers">
                Promote to Seller
              </Action>
              <Action x={192} width={138} height={44} background="#b73839" color="#ffffff" href="/dashboard/admin/users">
                Ban user
              </Action>
            </Box>
          </Box>
          <Box y={331} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Orders placed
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
                <Text size={13} line={19} weight={700} color="#14533f">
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
          </Box>
        </Box>
      </Screen>
    </>
  );
}

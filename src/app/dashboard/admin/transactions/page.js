import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Transactions" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Transactions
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
        <Box x={284} y={104} width={1120} height={635}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Transactions
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Monitor payment activity and verified revenue.
            </Text>
          </Box>
          <Box y={86} width={1120} height={130}>
            <Box width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total revenue
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 4.8L
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                All successful payments
              </Text>
            </Box>
            <Box x={378.67} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Paid transactions
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                284
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Verified
              </Text>
            </Box>
            <Box x={757.33} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Refunded amount
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 12,300
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Sample data
              </Text>
            </Box>
          </Box>
          <Box y={236} width={1120} height={48}>
            <Box y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={13}
                width={510}
                height={20}
                label="Search"
                placeholder="Search transaction ID"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Payment status ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Method ▾
            </Action>
          </Box>
          <Box y={304} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Payment transactions
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Transaction ID
              </Text>
              <Text x={178} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Order
              </Text>
              <Text x={323} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Buyer
              </Text>
              <Text x={468} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Seller
              </Text>
              <Text x={613} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Amount
              </Text>
              <Text x={768} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Method
              </Text>
              <Text x={898} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  TXN-1048
                </Text>
              </Box>
              <Box x={178} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1048
                </Text>
              </Box>
              <Box x={323} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  Ayesha R.
                </Text>
              </Box>
              <Box x={468} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir H.
                </Text>
              </Box>
              <Box x={613} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 38,500
                </Text>
              </Box>
              <Box x={768} y={17.5} width={130} height={19}>
                <Text size={13} line={19} color="#182923">
                  Stripe
                </Text>
              </Box>
              <Box x={898} y={12.5} width={174} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  TXN-1046
                </Text>
              </Box>
              <Box x={178} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1046
                </Text>
              </Box>
              <Box x={323} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi A.
                </Text>
              </Box>
              <Box x={468} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir H.
                </Text>
              </Box>
              <Box x={613} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 56,000
                </Text>
              </Box>
              <Box x={768} y={17.5} width={130} height={19}>
                <Text size={13} line={19} color="#182923">
                  Stripe
                </Text>
              </Box>
              <Box x={898} y={12.5} width={174} height={29}>
                <Box width={45} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Paid
                  </Text>
                </Box>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={170} height={19}>
                <Text size={13} line={19} color="#182923">
                  TXN-1018
                </Text>
              </Box>
              <Box x={178} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  #BD-1018
                </Text>
              </Box>
              <Box x={323} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  Maliha S.
                </Text>
              </Box>
              <Box x={468} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi A.
                </Text>
              </Box>
              <Box x={613} y={17.5} width={155} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 4,200
                </Text>
              </Box>
              <Box x={768} y={17.5} width={130} height={19}>
                <Text size={13} line={19} color="#182923">
                  Stripe
                </Text>
              </Box>
              <Box x={898} y={12.5} width={174} height={29}>
                <Box width={76} height={29} background="#fce8e7" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
                    Refunded
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

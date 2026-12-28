import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="Profile Settings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Seller  /  Profile Settings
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
        <Box x={284} y={104} width={1120} height={686}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Profile settings
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Update your business and personal information.
            </Text>
          </Box>
          <Box y={86} width={1120} height={600} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={25} y={25} width={1072} height={64}>
              <Box width={64} height={64} background="#e8f1e8" radius={32}>
                <Text x={17.5} y={16} size={22} line={32} weight={700} color="#14533f">
                  TH
                </Text>
              </Box>
              <Action x={80} y={10} width={210} height={44} background="#dfe7de" color="#14533f">
                Change profile image
              </Action>
            </Box>
            <Box x={25} y={107} width={1072} height={72}>
              <Box width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Full name
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Full name"
                    placeholder="Tanvir Hasan"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
              <Box x={544} width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Email address
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Email address"
                    placeholder="tanvir@example.com"
                    size={14}
                    color="#182923"
                    type="email"
                  />
                </Box>
              </Box>
            </Box>
            <Box x={25} y={197} width={1072} height={72}>
              <Box width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Phone number
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Phone number"
                    placeholder="+880 17XX XXX XXX"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
              <Box x={544} width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Address
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Address"
                    placeholder="Dhaka, Bangladesh"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
            </Box>
            <Box x={25} y={287} width={1072} height={72}>
              <Text size={13} line={19} weight={600} color="#182923">
                Business name
              </Text>
              <Box y={26} width={1072} height={46} background="#ffffff" radius={8} border="#dfe7de">
                <Field
                  x={13}
                  y={1}
                  width={1048}
                  height={44}
                  label="Business name"
                  placeholder="Tanvir's Secondhand Store"
                  size={14}
                  color="#182923"
                />
              </Box>
            </Box>
            <Box x={25} y={377} width={1072} height={136}>
              <Text size={13} line={19} weight={600} color="#182923">
                Business description
              </Text>
              <Box y={26} width={1072} height={110} background="#ffffff" radius={8} border="#dfe7de">
                <Text x={13} y={13} size={14} line={20} color="#66786d">
                  Carefully checked electronics and everyday essentials.
                </Text>
              </Box>
            </Box>
            <Action x={25} y={531} width={168} height={44} background="#14533f" color="#ffffff">
              Save changes
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

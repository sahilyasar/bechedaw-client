import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LabeledField, Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="BUYER" active="Profile Settings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Buyer  /  Profile Settings"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={145} height={42} href="/dashboard/user/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={10.5} y={9} size={14} line={20} weight={700} color="#14533f">
                  SY
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Sawda Yasar  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={442}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Profile settings
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Manage your personal and contact information.
            </Text>
          </Box>
          <Box as={Card} y={86} width={1120} height={356} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={25} y={25} width={1072} height={64}>
              <Box as={Avatar} width={64} height={64} background="#e8f1e8" radius={32}>
                <AvatarFallback className="bg-transparent">
                  <Text x={17} y={16} size={22} line={32} weight={700} color="#14533f">
                    AR
                  </Text>
                </AvatarFallback>
              </Box>
              <Action x={80} y={10} width={210} height={44} background="#dfe7de" color="#14533f">
                Change profile image
              </Action>
            </Box>
            <Box x={25} y={107} width={1072} height={72}>
              <LabeledField id="field-1" y={0} width={528} label="Full name" placeholder="Sawda Yasar" dark />
              <LabeledField
                id="field-2"
                x={544}
                y={0}
                width={528}
                label="Email address"
                placeholder="sawda@example.com"
                type="email"
                dark
              />
            </Box>
            <Box x={25} y={197} width={1072} height={72}>
              <LabeledField id="field-3" y={0} width={528} label="Phone number" placeholder="+880 17XX XXX XXX" dark />
              <LabeledField id="field-4" x={544} y={0} width={528} label="Address" placeholder="Dhaka, Bangladesh" dark />
            </Box>
            <Action x={25} y={287} width={168} height={44} background="#14533f" color="#ffffff">
              Save changes
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

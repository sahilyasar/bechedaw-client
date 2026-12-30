import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Box, Text, Action, LabeledField } from "@/components/market";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Page() {
  return (
    <DashboardScreen role="SELLER" active="Profile Settings">
      <Heading variant="dashboard" title="Profile settings" description="Update your business and personal information." />
      <Box as={Card} y={86} width={1120} height={600} background="#ffffff" radius={12} border="#dfe7de">
        <Box x={25} y={25} width={1072} height={64}>
          <Box as={Avatar} width={64} height={64} background="#e8f1e8" radius={32}>
            <AvatarFallback className="bg-transparent">
              <Text x={17.5} y={16} size={22} line={32} weight={700} color="#14533f">
                TH
              </Text>
            </AvatarFallback>
          </Box>
          <Action x={80} y={10} width={210} height={44} background="#dfe7de" color="#14533f">
            Change profile image
          </Action>
        </Box>
        <Box x={25} y={107} width={1072} height={72}>
          <LabeledField id="field-1" y={0} width={528} label="Full name" placeholder="Tanvir Hasan" dark />
          <LabeledField
            id="field-2"
            x={544}
            y={0}
            width={528}
            label="Email address"
            placeholder="tanvir@example.com"
            type="email"
            dark
          />
        </Box>
        <Box x={25} y={197} width={1072} height={72}>
          <LabeledField id="field-3" y={0} width={528} label="Phone number" placeholder="+880 17XX XXX XXX" dark />
          <LabeledField id="field-4" x={544} y={0} width={528} label="Address" placeholder="Dhaka, Bangladesh" dark />
        </Box>
        <LabeledField
          id="field-5"
          x={25}
          y={287}
          width={1072}
          label="Business name"
          placeholder="Tanvir's Secondhand Store"
          dark
        />
        <LabeledField
          id="field-6"
          x={25}
          y={377}
          width={1072}
          label="Business description"
          placeholder="Carefully checked electronics and everyday essentials."
          multilineHeight={110}
        />
        <Action x={25} y={531} width={168} height={44} background="#14533f" color="#ffffff">
          Save changes
        </Action>
      </Box>
    </DashboardScreen>
  );
}

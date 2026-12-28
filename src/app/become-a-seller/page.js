import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Navbar7, FooterLinks7 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1135} background="#f6f8f4">
        <Navbar7 />
        <Box x={64} y={150} width={1312} height={625}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Start selling on Bechedaw
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Submit your business details for administrator review.
            </Text>
          </Box>
          <Box y={94} width={1312} height={531}>
            <Box width={808} height={531} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={25} y={25} width={760} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Business name
                </Text>
                <Box y={26} width={760} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={736}
                    height={44}
                    label="Business name"
                    placeholder="Enter your business name"
                    size={14}
                    color="#66786d"
                  />
                </Box>
              </Box>
              <Box x={25} y={115} width={760} height={146}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Business description
                </Text>
                <Box y={26} width={760} height={120} background="#ffffff" radius={8} border="#dfe7de">
                  <Text x={13} y={13} size={14} line={20} color="#66786d">
                    Tell us what you plan to sell
                  </Text>
                </Box>
              </Box>
              <Box x={25} y={279} width={760} height={128} background="#f6f8f4" radius={10} border="#dfe7de">
                <Text x={19} y={19} size={16} line={23} weight={700} color="#182923">
                  NID or verification document
                </Text>
                <Text x={19} y={51} size={14} line={20} color="#66786d">
                  Upload JPG, PNG or PDF
                </Text>
                <Action x={19} y={80} width={190} height={44} background="#dfe7de" color="#14533f">
                  Select document
                </Action>
              </Box>
              <Text x={25} y={425} size={13} line={19} color="#66786d">
                Your verification details are reviewed privately by the admin.
              </Text>
              <Action
                x={25}
                y={462}
                width={760}
                height={44}
                background="#14533f"
                color="#ffffff"
                href="/dashboard/user/application"
              >
                Submit seller application
              </Action>
            </Box>
            <Box x={832} width={480} height={328} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={24} line={35} weight={700} color="#102d25">
                Get approved to sell
              </Text>
              <Text x={25} y={78} size={17} line={25} weight={700} color="#14533f">
                1. Submit application
              </Text>
              <Text x={25} y={121} size={14} line={20} color="#66786d">
                Complete your details and verification document.
              </Text>
              <Text x={25} y={159} size={17} line={25} weight={700} color="#14533f">
                2. Admin review
              </Text>
              <Text x={25} y={202} size={14} line={20} color="#66786d">
                Wait for your approval status.
              </Text>
              <Text x={25} y={240} size={17} line={25} weight={700} color="#14533f">
                3. Publish listings
              </Text>
              <Text x={25} y={283} size={14} line={20} color="#66786d">
                Create products after approval.
              </Text>
            </Box>
          </Box>
        </Box>
        <Box y={817} width={1440} height={318} background="#102d25">
          <FooterLinks7 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            © 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram
          </Text>
        </Box>
      </Screen>
    </>
  );
}

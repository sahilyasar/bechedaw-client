import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LabeledField, Screen, Box, Text, Action } from "@/components/market";
import { Navbar6, FooterLinks6 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1060} background="#f6f8f4">
        <Navbar6 />
        <Box x={64} y={150} width={1312} height={542}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              {"We're here to help"}
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Have a question about your listing, an order or the marketplace?
            </Text>
          </Box>
          <Box y={94} width={1312} height={448}>
            <Box as={Card} width={786} height={448} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={25} y={25} width={738} height={72}>
                <LabeledField id="field-1" y={0} width={360} label="Full name" placeholder="Enter your name" />
                <LabeledField
                  id="field-2"
                  x={378}
                  y={0}
                  width={360}
                  label="Email"
                  placeholder="you@example.com"
                  type="email"
                  dark
                />
              </Box>
              <LabeledField id="field-3" x={25} y={115} width={738} label="Subject" placeholder="Select a topic ▾" />
              <LabeledField
                id="field-4"
                x={25}
                y={205}
                width={738}
                label="Message"
                placeholder="Tell us how we can help"
                multilineHeight={130}
              />
              <Action x={25} y={379} width={738} height={44} background="#14533f" color="#ffffff">
                Send message
              </Action>
            </Box>
            <Box as={Card} x={810} y={46.5} width={502} height={355} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={26} line={38} weight={700} color="#182923">
                Get in touch
              </Text>
              <Text x={25} y={81} size={14} line={20} color="#66786d">
                Email
              </Text>
              <Text x={25} y={119} size={17} line={25} weight={700} color="#14533f">
                support@bechedaw.com
              </Text>
              <Box as={Separator} x={25} y={162} width={454} height={1} background="#dfe7de"></Box>
              <Text x={25} y={181} size={17} line={25} weight={700} color="#182923">
                Marketplace support
              </Text>
              <Text x={25} y={224} size={15} line={22} color="#66786d">
                {"Need help with buying, selling or payments? Our support team\ncan assist."}
              </Text>
              <Action x={25} y={286} width={454} height={44} background="#dfe7de" color="#14533f" href="/assistant">
                Open AI assistant
              </Action>
            </Box>
          </Box>
        </Box>
        <Box y={742} width={1440} height={318} background="#102d25">
          <FooterLinks6 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            {"© 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram"}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

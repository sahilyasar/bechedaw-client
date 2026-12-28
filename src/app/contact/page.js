import { Screen, Box, Text, Action, Field } from "@/components/market";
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
            <Box width={786} height={448} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={25} y={25} width={738} height={72}>
                <Box width={360} height={72}>
                  <Text size={13} line={19} weight={600} color="#182923">
                    Full name
                  </Text>
                  <Box y={26} width={360} height={46} background="#ffffff" radius={8} border="#dfe7de">
                    <Field
                      x={13}
                      y={1}
                      width={336}
                      height={44}
                      label="Full name"
                      placeholder="Enter your name"
                      size={14}
                      color="#66786d"
                    />
                  </Box>
                </Box>
                <Box x={378} width={360} height={72}>
                  <Text size={13} line={19} weight={600} color="#182923">
                    Email
                  </Text>
                  <Box y={26} width={360} height={46} background="#ffffff" radius={8} border="#dfe7de">
                    <Field
                      x={13}
                      y={1}
                      width={336}
                      height={44}
                      label="Email"
                      placeholder="you@example.com"
                      size={14}
                      color="#182923"
                      type="email"
                    />
                  </Box>
                </Box>
              </Box>
              <Box x={25} y={115} width={738} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Subject
                </Text>
                <Box y={26} width={738} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={714}
                    height={44}
                    label="Subject"
                    placeholder="Select a topic ▾"
                    size={14}
                    color="#66786d"
                  />
                </Box>
              </Box>
              <Box x={25} y={205} width={738} height={156}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Message
                </Text>
                <Box y={26} width={738} height={130} background="#ffffff" radius={8} border="#dfe7de">
                  <Text x={13} y={13} size={14} line={20} color="#66786d">
                    Tell us how we can help
                  </Text>
                </Box>
              </Box>
              <Action x={25} y={379} width={738} height={44} background="#14533f" color="#ffffff">
                Send message
              </Action>
            </Box>
            <Box x={810} y={46.5} width={502} height={355} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={26} line={38} weight={700} color="#182923">
                Get in touch
              </Text>
              <Text x={25} y={81} size={14} line={20} color="#66786d">
                Email
              </Text>
              <Text x={25} y={119} size={17} line={25} weight={700} color="#14533f">
                support@bechedaw.com
              </Text>
              <Box x={25} y={162} width={454} height={1} background="#dfe7de"></Box>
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
            © 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram
          </Text>
        </Box>
      </Screen>
    </>
  );
}

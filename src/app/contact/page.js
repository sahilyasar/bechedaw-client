import { Footer } from "@/components/footer";
import { Heading } from "@/components/headings";
import { Navbar } from "@/components/navbar";
import { Card } from "@/components/ui/card";
import { Screen, Box, Text, Action, LabeledField } from "@/components/market";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <Screen width={1440} height={1060} background="#f6f8f4">
      <Navbar active="contact" />
      <Box x={64} y={150} width={1312} height={542}>
        <Heading
          variant="page"
          title="We're here to help"
          description="Have a question about your listing, an order or the marketplace?"
        />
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
            <Action disabled x={25} y={379} width={738} height={44} background="#14533f" color="#ffffff">
              Messaging unavailable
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
      <Footer y={742} />
    </Screen>
  );
}

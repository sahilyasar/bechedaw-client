import { Screen, Box, Text, Action, Field } from "@/components/market";
import { BrandPanel } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1080} background="#f6f8f4">
        <BrandPanel />
        <Box x={720} y={52} width={610} height={877}>
          <Text x={30} y={30} size={14} line={20} weight={600} color="#14533f" href="/">
            ← Back to home
          </Text>
          <Text x={30} y={67} size={36} line={42} weight={700} heading color="#102d25">
            Create a seller account
          </Text>
          <Text x={30} y={126} size={16} line={23} color="#66786d">
            Apply to start selling through Bechedaw.com.
          </Text>
          <Box x={30} y={166} width={550} height={84}>
            <Box width={268} height={84} background="#ffffff" radius={10} border="#dfe7de" href="/register">
              <Text x={13} y={13} size={15} line={22} weight={700} color="#14533f">
                ○  I want to Buy
              </Text>
              <Text x={13} y={39} size={12} line={17} color="#66786d">
                Discover and purchase goods.
              </Text>
            </Box>
            <Box x={282} width={268} height={84} background="#e8f1e8" radius={10} border="#14533f">
              <Text x={13} y={13} size={15} line={22} weight={700} color="#14533f">
                ●  I want to Sell
              </Text>
              <Text x={13} y={39} size={12} line={17} color="#66786d">
                Apply for seller approval.
              </Text>
            </Box>
          </Box>
          <Box x={30} y={267} width={550} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Full name
            </Text>
            <Box y={26} width={550} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={526}
                height={44}
                label="Full name"
                placeholder="Enter your name"
                size={14}
                color="#66786d"
              />
            </Box>
          </Box>
          <Box x={30} y={356} width={550} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Email address
            </Text>
            <Box y={26} width={550} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={526}
                height={44}
                label="Email address"
                placeholder="you@example.com"
                size={14}
                color="#182923"
                type="email"
              />
            </Box>
          </Box>
          <Box x={30} y={445} width={550} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Profile photo URL
            </Text>
            <Box y={26} width={550} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={526}
                height={44}
                label="Profile photo URL"
                placeholder="https://example.com/avatar.jpg"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Box x={30} y={534} width={550} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Password
            </Text>
            <Box y={26} width={550} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={526}
                height={44}
                label="Password"
                placeholder="Enter your password"
                size={14}
                color="#66786d"
                type="password"
              />
            </Box>
          </Box>
          <Text x={30} y={623} size={13} line={19} color="#66786d">
            Use at least 6 characters, one uppercase and one lowercase letter.
          </Text>
          <Box x={30} y={659} width={310} height={29} background="#fff0c9" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
              Seller approval is required before listing products.
            </Text>
          </Box>
          <Action
            x={30}
            y={705}
            width={550}
            height={44}
            background="#14533f"
            color="#ffffff"
            href="/dashboard/seller/application"
          >
            Create account
          </Action>
          <Action x={30} y={766} width={550} height={44} background="#dfe7de" color="#14533f">
            Continue with Google
          </Action>
          <Text x={30} y={827} size={14} line={20} weight={500} color="#14533f" href="/login">
            Already have an account?  Log in
          </Text>
        </Box>
      </Screen>
    </>
  );
}

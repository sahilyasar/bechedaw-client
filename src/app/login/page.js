import { Screen, Box, Text, Action, Field } from "@/components/market";
import { BrandPanel, MobileNavigation4 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1080} background="#f6f8f4">
        <BrandPanel />
        <Box x={720} y={145} width={610} height={553}>
          <Text x={30} y={30} size={14} line={20} weight={600} color="#14533f" href="/">
            ← Back to home
          </Text>
          <Text x={30} y={67} size={36} line={42} weight={700} heading color="#102d25">
            Welcome back
          </Text>
          <Text x={30} y={126} size={16} line={23} color="#66786d">
            Sign in to manage purchases and listings.
          </Text>
          <Box x={30} y={166} width={550} height={72}>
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
          <Box x={30} y={255} width={550} height={72}>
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
          <Text x={30} y={344} size={14} line={20} color="#66786d">
            □ Keep me signed in
          </Text>
          <Action x={30} y={381} width={550} height={44} background="#14533f" color="#ffffff" href="/dashboard/user/menu">
            Sign in
          </Action>
          <Action x={30} y={442} width={550} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user/menu">
            Continue with Google
          </Action>
          <Text x={30} y={503} size={14} line={20} weight={500} color="#14533f" href="/register">
            {"Don't have an account?  Register"}
          </Text>
        </Box>
      </Screen>
      <Screen width={390} height={638} background="#f6f8f4">
        <MobileNavigation4 />
        <Box x={16} y={138} width={358} height={452}>
          <Text size={29} line={34} weight={700} heading color="#102d25">
            Welcome back
          </Text>
          <Text y={52} size={14} line={20} color="#66786d">
            Sign in to manage purchases and listings.
          </Text>
          <Box y={90} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Email
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Email"
                placeholder="you@example.com"
                size={14}
                color="#182923"
                type="email"
              />
            </Box>
          </Box>
          <Box y={180} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Password
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Password"
                placeholder="Enter your password"
                size={14}
                color="#66786d"
                type="password"
              />
            </Box>
          </Box>
          <Text y={270} size={14} line={20} color="#66786d">
            □  Keep me signed in
          </Text>
          <Action y={308} width={358} height={44} background="#14533f" color="#ffffff" href="/dashboard/user/orders">
            Sign in
          </Action>
          <Action y={370} width={358} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user/orders">
            Continue with Google
          </Action>
          <Text y={432} size={14} line={20} weight={500} color="#14533f" href="/register">
            {"Don't have an account? Register"}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

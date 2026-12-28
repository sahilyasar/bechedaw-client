import { Screen, Box, Text, Action, Field } from "@/components/market";
import { MobileNavigation2, BrandPanel } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1080} background="#f6f8f4">
        <BrandPanel />
        <Box x={720} y={52} width={610} height={831}>
          <Text x={30} y={30} size={14} line={20} weight={600} color="#14533f" href="/">
            ← Back to home
          </Text>
          <Text x={30} y={67} size={36} line={42} weight={700} heading color="#102d25">
            Create your account
          </Text>
          <Text x={30} y={126} size={16} line={23} color="#66786d">
            Choose how you want to use Bechedaw.com.
          </Text>
          <Box x={30} y={166} width={550} height={84}>
            <Box width={268} height={84} background="#e8f1e8" radius={10} border="#14533f">
              <Text x={13} y={13} size={15} line={22} weight={700} color="#14533f">
                ●  I want to Buy
              </Text>
              <Text x={13} y={39} size={12} line={17} color="#66786d">
                Discover and purchase goods.
              </Text>
            </Box>
            <Box x={282} width={268} height={84} background="#ffffff" radius={10} border="#dfe7de" href="/register/seller">
              <Text x={13} y={13} size={15} line={22} weight={700} color="#14533f">
                ○  I want to Sell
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
          <Action x={30} y={659} width={550} height={44} background="#14533f" color="#ffffff" href="/dashboard/user/menu">
            Create account
          </Action>
          <Action x={30} y={720} width={550} height={44} background="#dfe7de" color="#14533f">
            Continue with Google
          </Action>
          <Text x={30} y={781} size={14} line={20} weight={500} color="#14533f" href="/login">
            Already have an account?  Log in
          </Text>
        </Box>
      </Screen>
      <Screen width={390} height={900} background="#f6f8f4">
        <MobileNavigation2 />
        <Box x={16} y={138} width={358} height={708}>
          <Text size={27} line={39} weight={700} color="#102d25">
            Create your account
          </Text>
          <Text y={57} size={14} line={20} color="#66786d">
            Buy pre-owned goods or become a verified seller.
          </Text>
          <Box y={95} width={358} height={56}>
            <Action y={6} width={174} height={44} background="#14533f" color="#ffffff">
              ● Buy
            </Action>
            <Action x={184} y={6} width={174} height={44} background="#dfe7de" color="#14533f">
              ○ Sell
            </Action>
          </Box>
          <Box y={169} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Full name
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Full name"
                placeholder="Enter your name"
                size={14}
                color="#66786d"
              />
            </Box>
          </Box>
          <Box y={259} width={358} height={72}>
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
          <Box y={349} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Profile image URL
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Profile image URL"
                placeholder="https://example.com/avatar.jpg"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Box y={439} width={358} height={72}>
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
          <Text y={529} size={12} line={17} color="#66786d">
            At least 6 characters, one uppercase and lowercase letter.
          </Text>
          <Action y={564} width={358} height={44} background="#14533f" color="#ffffff" href="/dashboard/user/orders">
            Create account
          </Action>
          <Action y={626} width={358} height={44} background="#dfe7de" color="#14533f" href="/dashboard/user/orders">
            Continue with Google
          </Action>
          <Text y={688} size={14} line={20} weight={500} color="#14533f" href="/login">
            Already have an account? Log in
          </Text>
        </Box>
      </Screen>
    </>
  );
}

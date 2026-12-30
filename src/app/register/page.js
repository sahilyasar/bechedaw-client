import { MobileNavbar } from "@/components/navbar";
import { Registration } from "@/components/registration";
import { Screen, Box, Text, Action, LabeledField } from "@/components/market";

export default function Page() {
  return (
    <>
      <Registration />
      <Screen width={390} height={900} background="#f6f8f4">
        <MobileNavbar />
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
          <LabeledField id="field-5" y={169} width={358} label="Full name" placeholder="Enter your name" />
          <LabeledField id="field-6" y={259} width={358} label="Email" placeholder="you@example.com" type="email" dark />
          <LabeledField
            id="field-7"
            y={349}
            width={358}
            label="Profile image URL"
            placeholder="https://example.com/avatar.jpg"
            dark
          />
          <LabeledField
            id="field-8"
            y={439}
            width={358}
            label="Password"
            placeholder="Enter your password"
            type="password"
          />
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
            {"Already have an account? Log in"}
          </Text>
        </Box>
      </Screen>
    </>
  );
}

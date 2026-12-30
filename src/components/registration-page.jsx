import { AuthForm } from "@/components/auth-form";
import { MobileNavbar } from "@/components/navbar";

import { Screen, Box, Text, Action, LabeledField } from "@/components/market";

import { Registration } from "./registration";
export function RegistrationPage({ seller = false }) {
  return (
    <>
      <Registration seller={seller} />
      <Screen width={390} height={900} background="#f6f8f4">
        <MobileNavbar />
        <AuthForm register seller={seller}>
          <Box x={16} y={138} width={358} height={708}>
            <Text size={27} line={39} weight={700} color="#102d25">
              {seller ? "Create a seller account" : "Create your account"}
            </Text>
            <Text y={57} size={14} line={20} color="#66786d">
              {seller
                ? "Seller approval is required before listing products."
                : "Buy pre-owned goods or become a verified seller."}
            </Text>
            <Box y={95} width={358} height={56}>
              <Action
                y={6}
                width={174}
                height={44}
                background={seller ? "#dfe7de" : "#14533f"}
                color={seller ? "#14533f" : "#ffffff"}
                href={seller ? "/register" : undefined}
              >
                {seller ? "○ Buy" : "● Buy"}
              </Action>
              <Action
                x={184}
                y={6}
                width={174}
                height={44}
                background={seller ? "#14533f" : "#dfe7de"}
                color={seller ? "#ffffff" : "#14533f"}
                href={seller ? undefined : "/register/seller"}
              >
                {seller ? "● Sell" : "○ Sell"}
              </Action>
            </Box>
            <LabeledField
              id="field-5"
              name="name"
              autoComplete="name"
              y={169}
              width={358}
              label="Full name"
              placeholder="Enter your name"
            />
            <LabeledField
              id="field-6"
              name="email"
              autoComplete="email"
              y={259}
              width={358}
              label="Email"
              placeholder="you@example.com"
              type="email"
              dark
            />
            <LabeledField
              id="field-7"
              name="image"
              autoComplete="url"
              type="url"
              y={349}
              width={358}
              label="Profile image URL"
              placeholder="https://example.com/avatar.jpg"
              dark
            />
            <LabeledField
              id="field-8"
              name="password"
              autoComplete="new-password"
              y={439}
              width={358}
              label="Password"
              placeholder="Enter your password"
              type="password"
            />
            <Text y={529} size={12} line={17} color="#66786d">
              At least 6 characters, one uppercase and lowercase letter.
            </Text>
            <Action y={564} width={358} height={44} background="#14533f" color="#ffffff" submit>
              Create account
            </Action>
            <Action y={626} width={358} height={44} background="#dfe7de" color="#14533f" google>
              Continue with Google
            </Action>
            <Text y={688} size={14} line={20} weight={500} color="#14533f" href="/login">
              {"Already have an account? Log in"}
            </Text>
          </Box>
        </AuthForm>
      </Screen>
    </>
  );
}

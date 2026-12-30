import { AuthForm } from "@/components/auth-form";
import { BrandPanel } from "@/components/brand";
import { MobileNavbar } from "@/components/navbar";
import { Screen, Box, Text, Action, LabeledField } from "@/components/market";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function Page() {
  return (
    <>
      <Screen width={1440} height={1080} background="#f6f8f4">
        <BrandPanel />
        <AuthForm>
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
            <LabeledField
              id="field-1"
              name="email"
              autoComplete="email"
              x={30}
              y={166}
              width={550}
              label="Email address"
              placeholder="you@example.com"
              type="email"
              dark
            />
            <LabeledField
              id="field-2"
              name="password"
              autoComplete="current-password"
              x={30}
              y={255}
              width={550}
              label="Password"
              placeholder="Enter your password"
              type="password"
            />
            <Label
              className="option"
              style={{ left: 30, top: 344, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
            >
              <Checkbox name="remember" className="sr-only" />
              <span className="unchecked">{"□ Keep me signed in"}</span>
              <span className="checked">{"☑ Keep me signed in"}</span>
            </Label>
            <Action x={30} y={381} width={550} height={44} background="#14533f" color="#ffffff" submit>
              Sign in
            </Action>
            <Action x={30} y={442} width={550} height={44} background="#dfe7de" color="#14533f" google>
              Continue with Google
            </Action>
            <Text x={30} y={503} size={14} line={20} weight={500} color="#14533f" href="/register">
              {"Don't have an account?  Register"}
            </Text>
          </Box>
        </AuthForm>
      </Screen>
      <Screen width={390} height={638} background="#f6f8f4">
        <MobileNavbar compact />
        <AuthForm>
          <Box x={16} y={138} width={358} height={452}>
            <Text size={29} line={34} weight={700} heading color="#102d25">
              Welcome back
            </Text>
            <Text y={52} size={14} line={20} color="#66786d">
              Sign in to manage purchases and listings.
            </Text>
            <LabeledField
              id="field-3"
              name="email"
              autoComplete="email"
              y={90}
              width={358}
              label="Email"
              placeholder="you@example.com"
              type="email"
              dark
            />
            <LabeledField
              id="field-4"
              name="password"
              autoComplete="current-password"
              y={180}
              width={358}
              label="Password"
              placeholder="Enter your password"
              type="password"
            />
            <Label
              className="option"
              style={{ left: 0, top: 270, color: "#66786d", fontSize: 14, lineHeight: "20px", fontWeight: 400 }}
            >
              <Checkbox name="remember" className="sr-only" />
              <span className="unchecked">{"□  Keep me signed in"}</span>
              <span className="checked">{"☑  Keep me signed in"}</span>
            </Label>
            <Action y={308} width={358} height={44} background="#14533f" color="#ffffff" submit>
              Sign in
            </Action>
            <Action y={370} width={358} height={44} background="#dfe7de" color="#14533f" google>
              Continue with Google
            </Action>
            <Text y={432} size={14} line={20} weight={500} color="#14533f" href="/register">
              {"Don't have an account? Register"}
            </Text>
          </Box>
        </AuthForm>
      </Screen>
    </>
  );
}

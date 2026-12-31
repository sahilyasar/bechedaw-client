import { AuthForm } from "../auth-form";
import { Box, Text, Action, LabeledField } from "../market";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

function LoginHeading({ mobile }) {
  if (mobile)
    return (
      <>
        <Text size={29} line={34} weight={700} heading color="#102d25">
          Welcome back
        </Text>
        <Text y={52} size={14} line={20} color="#66786d">
          Sign in to manage purchases and listings.
        </Text>
      </>
    );
  return (
    <>
      <Text x={30} y={30} size={14} line={20} weight={600} color="#14533f" href="/">
        ← Back to home
      </Text>
      <Text x={30} y={67} size={36} line={42} weight={700} heading color="#102d25">
        Welcome back
      </Text>
      <Text x={30} y={126} size={16} line={23} color="#66786d">
        Sign in to manage purchases and listings.
      </Text>
    </>
  );
}
function RememberMe({ mobile }) {
  const label = mobile ? "  Keep me signed in" : " Keep me signed in";
  return (
    <Label
      className="option"
      style={{
        left: mobile ? 0 : 30,
        top: mobile ? 270 : 344,
        color: "#66786d",
        fontSize: 14,
        lineHeight: "20px",
        fontWeight: 400,
      }}
    >
      <Checkbox name="remember" className="sr-only" />
      <span className="unchecked">{"□" + label}</span>
      <span className="checked">{"☑" + label}</span>
    </Label>
  );
}
export function LoginForm({ mobile = false }) {
  const x = mobile ? 0 : 30;
  const width = mobile ? 358 : 550;
  return (
    <AuthForm>
      <Box x={mobile ? 16 : 720} y={mobile ? 138 : 145} width={mobile ? 358 : 610} height={mobile ? 452 : 553}>
        <LoginHeading mobile={mobile} />
        <LabeledField
          id={mobile ? "field-3" : "field-1"}
          name="email"
          autoComplete="email"
          x={x}
          y={mobile ? 90 : 166}
          width={width}
          label={mobile ? "Email" : "Email address"}
          placeholder="you@example.com"
          type="email"
          dark
        />
        <LabeledField
          id={mobile ? "field-4" : "field-2"}
          name="password"
          autoComplete="current-password"
          x={x}
          y={mobile ? 180 : 255}
          width={width}
          label="Password"
          placeholder="Enter your password"
          type="password"
        />
        <RememberMe mobile={mobile} />
        <Action x={x} y={mobile ? 308 : 381} width={width} height={44} background="#14533f" color="#ffffff" submit>
          Sign in
        </Action>
        <Action x={x} y={mobile ? 370 : 442} width={width} height={44} background="#dfe7de" color="#14533f" google>
          Continue with Google
        </Action>
        <Text x={x} y={mobile ? 432 : 503} size={14} line={20} weight={500} color="#14533f" href="/register">
          {mobile ? "Don't have an account? Register" : "Don't have an account?  Register"}
        </Text>
      </Box>
    </AuthForm>
  );
}

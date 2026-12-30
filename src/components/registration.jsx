import { AuthForm } from "@/components/auth-form";
import { BrandPanel } from "@/components/brand";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action, LabeledField } from "@/components/market";

function RoleChoice({ x, selected, title, description, href }) {
  return (
    <Box
      x={x}
      width={268}
      height={84}
      background={selected ? "#e8f1e8" : "#ffffff"}
      radius={10}
      border={selected ? "#14533f" : "#dfe7de"}
      href={selected ? undefined : href}
    >
      <Text x={13} y={13} size={15} line={22} weight={700} color="#14533f">
        {(selected ? "●  " : "○  ") + "I want to " + title}
      </Text>
      <Text x={13} y={39} size={12} line={17} color="#66786d">
        {description}
      </Text>
    </Box>
  );
}
export function Registration({ seller = false }) {
  const extra = seller ? 46 : 0;
  return (
    <Screen width={1440} height={1080} background="#f6f8f4">
      <BrandPanel />
      <AuthForm register seller={seller}>
        <Box x={720} y={52} width={610} height={831 + extra}>
          <Text x={30} y={30} size={14} line={20} weight={600} color="#14533f" href="/">
            ← Back to home
          </Text>
          <Text x={30} y={67} size={36} line={42} weight={700} heading color="#102d25">
            {seller ? "Create a seller account" : "Create your account"}
          </Text>
          <Text x={30} y={126} size={16} line={23} color="#66786d">
            {seller ? "Apply to start selling through Bechedaw.com." : "Choose how you want to use Bechedaw.com."}
          </Text>
          <Box x={30} y={166} width={550} height={84}>
            <RoleChoice selected={!seller} title="Buy" description="Discover and purchase goods." href="/register" />
            <RoleChoice
              x={282}
              selected={seller}
              title="Sell"
              description="Apply for seller approval."
              href="/register/seller"
            />
          </Box>
          <LabeledField
            id="field-1"
            name="name"
            autoComplete="name"
            x={30}
            y={267}
            width={550}
            label="Full name"
            placeholder="Enter your name"
          />
          <LabeledField
            id="field-2"
            name="email"
            autoComplete="email"
            x={30}
            y={356}
            width={550}
            label="Email address"
            placeholder="you@example.com"
            type="email"
            dark
          />
          <LabeledField
            id="field-3"
            name="image"
            autoComplete="url"
            type="url"
            x={30}
            y={445}
            width={550}
            label="Profile photo URL"
            placeholder="https://example.com/avatar.jpg"
            dark
          />
          <LabeledField
            id="field-4"
            name="password"
            autoComplete="new-password"
            x={30}
            y={534}
            width={550}
            label="Password"
            placeholder="Enter your password"
            type="password"
          />
          <Text x={30} y={623} size={13} line={19} color="#66786d">
            Use at least 6 characters, one uppercase and one lowercase letter.
          </Text>
          {seller && (
            <Badge
              className="status absolute"
              style={{ left: 30, top: 659, width: 310, background: "#fff0c9", color: "#9b6107" }}
            >
              Seller approval is required before listing products.
            </Badge>
          )}
          <Action
            x={30}
            y={659 + extra}
            width={550}
            height={44}
            background="#14533f"
            color="#ffffff"

            submit
          >
            Create account
          </Action>
          <Action x={30} y={720 + extra} width={550} height={44} background="#dfe7de" color="#14533f" google>
            Continue with Google
          </Action>
          <Text x={30} y={781 + extra} size={14} line={20} weight={500} color="#14533f" href="/login">
            {"Already have an account?  Log in"}
          </Text>
        </Box>
      </AuthForm>
    </Screen>
  );
}

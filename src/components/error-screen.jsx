import { Navbar } from "./navbar";
import { Screen, Box, Text, Action } from "./market";
export function ErrorScreen({ code, title, description }) {
  const missing = code === 404;
  return (
    <Screen width={1440} height={980} background="#f6f8f4">
      <Navbar active={missing ? "" : "home"} />
      <Box x={340} y={220} width={760} height={328} background="#ffffff" radius={20} border="#dfe7de">
        <Text x={missing ? 307.5 : 308.5} y={41} size={76} line={88} weight={800} heading color="#14533f">
          {code}
        </Text>
        <Text x={missing ? 219.22 : 214.14} y={147} size={32} line={37} weight={700} heading color="#102d25">
          {title}
        </Text>
        <Text x={missing ? 128.46 : 43.57} y={202} size={16} line={23} color="#66786d">
          {description}
        </Text>
        <Action x={255} y={243} width={250} height={44} background="#14533f" color="#ffffff" href="/">
          Return to homepage
        </Action>
      </Box>
    </Screen>
  );
}

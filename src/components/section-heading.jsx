import { Heading } from "./headings";
import { Box, Action } from "./market";
export function SectionHeading({ y, title, description, href, action }) {
  return (
    <Box y={y} width={1312} height={64}>
      <Heading variant="section" title={title} description={description} />
      {href && (
        <Action x={1046} y={10} width={260} height={44} background="#dfe7de" color="#14533f" href={href}>
          {action}
        </Action>
      )}
    </Box>
  );
}

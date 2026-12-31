import { Screen, Box } from "./market";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

export function MarketplaceLayout({ active, height, footerY, children }) {
  return (
    <Screen width={1440} height={height} background="#f6f8f4">
      <Navbar active={active} />
      <Box x={64} y={150} width={1312} height={footerY ? footerY - 192 : undefined}>
        {children}
      </Box>
      {footerY && <Footer y={footerY} />}
    </Screen>
  );
}

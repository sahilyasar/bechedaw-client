import { Box, Screen } from "../market";
import { Navbar, MobileNavbar } from "../navbar";
import { Footer } from "../footer";
export function HomeLayout({ mobile = false, children }) {
  if (mobile)
    return (
      <Screen width={390} height={2714} background="#f6f8f4">
        <MobileNavbar />
        <Box x={16} y={138} width={358} height={1991}>
          {children}
        </Box>
        <Footer mobile />
      </Screen>
    );
  return (
    <Screen width={1440} height={2882} background="#f6f8f4">
      <Navbar />
      <Box x={64} y={144} width={1312} height={2378}>
        {children}
      </Box>
      <Footer />
    </Screen>
  );
}

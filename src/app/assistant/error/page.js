import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Navbar3 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={980} background="#f6f8f4">
        <Navbar3 />
        <Box x={64} y={150} width={1312} height={683}>
          <Box width={860} height={335} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={25} y={25} size={25} line={36} weight={700} color="#14533f">
              Bechedaw Assistant
            </Text>
            <Text x={25} y={79} size={16} line={23} weight={500} color="#182923">
              Looking for a used laptop under ৳60,000.
            </Text>
            <Box x={25} y={120} width={205} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                •••  Finding matching products…
              </Text>
            </Box>
            <Box x={25} y={167} width={812} height={81} background="#fce8e7" radius={10}>
              <Text x={14} y={14} size={17} line={25} weight={700} color="#b73839">
                {"Couldn't connect to the assistant"}
              </Text>
              <Text x={14} y={47} size={14} line={20} color="#66786d">
                Please try again. Your conversation is saved in this session.
              </Text>
            </Box>
            <Action x={25} y={266} width={150} height={44} background="#dfe7de" color="#14533f" href="/assistant">
              Try again
            </Action>
          </Box>
          <Box y={363} width={860} height={320} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={25} y={25} size={22} line={32} weight={700} color="#182923">
              Notifications
            </Text>
            <Box x={25} y={69} width={297} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                ✓  Listing approved. Now visible in marketplace.
              </Text>
            </Box>
            <Box x={25} y={110} width={239} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                ✓  Payment verified. Order confirmed.
              </Text>
            </Box>
            <Box x={25} y={151} width={336} height={29} background="#fce8e7" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
                !  Seller application rejected. Please review the reason.
              </Text>
            </Box>
            <Box x={25} y={192} width={812} height={72}>
              <Text size={13} line={19} weight={600} color="#182923">
                Price
              </Text>
              <Box y={26} width={812} height={46} background="#ffffff" radius={8} border="#b73839">
                <Field
                  x={13}
                  y={1}
                  width={788}
                  height={44}
                  label="Price"
                  placeholder="Enter a valid positive amount"
                  size={14}
                  color="#66786d"
                />
              </Box>
            </Box>
            <Text x={25} y={276} size={13} line={19} weight={500} color="#b73839">
              Price must be greater than zero.
            </Text>
          </Box>
        </Box>
      </Screen>
    </>
  );
}

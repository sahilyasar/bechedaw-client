import { Box } from "../market";
import { Latest } from "../listing-card";
export function LatestListings() {
  return (
    <Box y={1966} width={1312} height={220}>
      <Latest path="/listings/latest?limit=4" />
    </Box>
  );
}

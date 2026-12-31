import { ErrorScreen } from "@/components/error-screen";
export default function Unauthorized() {
  return (
    <ErrorScreen
      code={403}
      title={"You're not authorized"}
      description="This area is restricted to an authorized account. Please sign in or return to the marketplace."
    />
  );
}

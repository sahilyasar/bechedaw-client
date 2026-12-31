import { ErrorScreen } from "@/components/error-screen";
export default function Missing() {
  return (
    <ErrorScreen
      code={404}
      title="This page has moved"
      description={"The page you're looking for doesn't exist or may have been removed."}
    />
  );
}

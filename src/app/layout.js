import { Suspense } from "react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata = {
  title: "Bechedaw.com | Community marketplace",
  description: "Discover quality pre-owned goods near you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Suspense>{children}</Suspense>
      </body>
    </html>
  );
}

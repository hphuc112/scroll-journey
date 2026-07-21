import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://journey.tranhoangphucttb.dev"),
  title: "Scroll Journey",
  description:
    "An abstract, scroll-driven visual journey through color, shape, and typography.",
  openGraph: {
    title: "Scroll Journey",
    description:
      "An abstract, scroll-driven visual journey through color, shape, and typography.",
    url: "https://journey.tranhoangphucttb.dev",
    siteName: "Scroll Journey",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scroll Journey",
    description:
      "An abstract, scroll-driven visual journey through color, shape, and typography.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

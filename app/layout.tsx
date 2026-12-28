import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";

const title = "Springforth Capital Advisors | Investment Banking & M&A";
const description = "Partner-led mid-market investment banking in India, Singapore and the USA. Explore private capital, mergers and acquisitions, structured debt and strategic advisory.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/icon.png" },
  metadataBase: new URL("https://springforthcap.com"),
  openGraph: { title, description, type: "website", images: ["/skyline.webp"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

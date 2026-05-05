import type { Metadata } from "next";
import "@/app/globals.css";
import CookieConsentBanner from "@/app/components/CookieConsent";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "INTERCORE",
    description: "Home to the highest quality audio equipment",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased overflow-x-hidden`}>
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
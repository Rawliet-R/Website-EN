import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "./globals.css";
import { Suspense } from "react";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://hub-en.rawliet-app.uk"),
  title: "Rawliet.EN - Learn Japanese, Step by Step",
  description:
    "Japanese learning apps and a download hub by Rawliet. Start with MNN Learning Sora, the English edition of the Minna no Nihongo app.",
  keywords: [
    "learn japanese",
    "minna no nihongo",
    "MNN Learning",
    "JLPT N5",
    "JLPT N4",
    "JFT-Basic",
    "Rawliet"
  ],
  openGraph: {
    title: "Rawliet.EN - Learn Japanese, Step by Step",
    description:
      "Japanese learning apps and a download hub by Rawliet. Start with MNN Learning Sora, the English edition of the Minna no Nihongo app.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://hub-en.rawliet-app.uk",
    siteName: "Rawliet.EN",
    locale: "en_US",
    type: "website",
    images: ["/brand/banner-full.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rawliet.EN - Learn Japanese, Step by Step",
    description:
      "Japanese learning apps and a download hub by Rawliet. Start with MNN Learning Sora, the English edition of the Minna no Nihongo app.",
    images: ["/brand/banner-full.jpg"]
  },
  icons: {
    icon: "/icons/logo.png",
    apple: "/icons/logo.png"
  }
};

export const viewport = {
  themeColor: "#264E92",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body antialiased text-ink bg-white">
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}

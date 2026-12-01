import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Montserrat, Inter, Shantell_Sans } from "next/font/google";

const brandFont = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--ca-font-brand" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--ca-font-body" });
// A hint of handwriting for the text inside contexts.
const handFont = Shantell_Sans({ subsets: ["latin"], variable: "--ca-font-hand" });

const DESCRIPTION = `${SITE.tagline} A library of ready-made contexts for any AI chat or agent. Paste a link, or add one to your profile and make it yours.`;

// og:image and twitter:image come from app/opengraph-image.png and app/twitter-image.png.
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: DESCRIPTION,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name}: ${SITE.tagline}`,
    description: DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}: ${SITE.tagline}`,
    description: DESCRIPTION,
  },
};

export const viewport = { themeColor: "#06126A" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${brandFont.variable} ${bodyFont.variable} ${handFont.variable}`}>
      <body>
        <Navbar />
        <main className="container py-4">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

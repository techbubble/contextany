import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/config";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: `${SITE.tagline} A library of ready-to-use contexts for any AI chat or agent.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <main className="container py-4">{children}</main>
        <Analytics />
      </body>
    </html>
  );
}

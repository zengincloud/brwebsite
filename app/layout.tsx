import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Theme } from "@radix-ui/themes"
import Script from "next/script"
import CookieBanner from "@/components/cookie-banner"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://boilerroom.ai"),
  title: "boilerroom | Sales software for manufacturing, industrial & field services teams",
  description:
    "boilerroom puts calls, follow-ups, and notes in one place so manufacturing, industrial, and field services sales reps spend less time on admin and more time with customers.",
  generator: "v0.app",

  openGraph: {
    title: "boilerroom | Less admin. More customer conversations.",
    description:
      "boilerroom puts calls, follow-ups, and notes in one place so manufacturing, industrial, and field services sales reps spend less time on admin and more time with customers.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "boilerroom - Less admin. More customer conversations.",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "boilerroom | Less admin. More customer conversations.",
    description:
      "boilerroom puts calls, follow-ups, and notes in one place so manufacturing, industrial, and field services sales reps spend less time on admin and more time with customers.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/brgardientfav.png",
    apple: "/brgardientfav.png",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "boilerroom",
  alternateName: ["boilerroom.ai", "Boiler Room AI", "Boilr AI", "boilerroom sales software"],
  url: "https://boilerroom.ai",
  applicationCategory: "BusinessApplication",
  description:
    "Sales software that puts calls, follow-ups, and notes in one place so manufacturing, industrial, and field services sales reps spend less time on admin and more time with customers.",
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Sales reps, sales managers, and revenue leaders at manufacturing, industrial, distribution, and field services companies",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <Theme accentColor="green" grayColor="sand" appearance="light" radius="large" scaling="100%">
          {children}
        </Theme>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
        <CookieBanner />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-JDLS2XH893" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-JDLS2XH893');`}</Script>
        <Script id="rb2b" strategy="afterInteractive">{`!function(key) {
if (window.reb2b) return;
window.reb2b = {loaded: true};
var s = document.createElement("script");
s.async = true;
s.src = "https://ddwl4m2hdecbv.cloudfront.net/b/" + key + "/" + key + ".js.gz";
document.getElementsByTagName("script")[0].parentNode.insertBefore(s, document.getElementsByTagName("script")[0]);
}("DNXY8HDP4XO0");`}</Script>
      </body>
    </html>
  )
}

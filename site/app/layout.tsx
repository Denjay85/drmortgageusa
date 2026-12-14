import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const origin = "https://drmortgageusa.com";
// Production exports must be indexable by default. Preview builds can still
// opt out explicitly, and Flask adds an X-Robots-Tag while in preview mode.
const indexable = process.env.NEXT_PUBLIC_INDEXABLE !== "false";

export const metadata: Metadata = {
    metadataBase: new URL(origin),
    title: {
      default: "DR. Mortgage USA | Florida Mortgage Guidance",
      template: "%s | DR. Mortgage USA",
    },
    description:
      "Clear mortgage options, useful calculators, and human guidance for Florida buyers and homeowners.",
    icons: {
      icon: "/media/logo.webp",
      shortcut: "/media/logo.webp",
      apple: "/media/logo.webp",
    },
    openGraph: {
      title: "DR. Mortgage USA",
      description: "Understand the numbers before you make the move.",
      url: origin,
      siteName: "DR. Mortgage USA",
      type: "website",
      images: [{
        url: `${origin}/dennis-ross-headshot.png`,
        width: 1000,
        height: 1000,
        type: "image/png",
        alt: "Dennis Ross, DR. Mortgage USA Florida mortgage broker and Navy veteran",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: "DR. Mortgage USA",
      description: "Understand the numbers before you make the move.",
      images: [`${origin}/dennis-ross-headshot.png`],
    },
    verification: {
      google: "Q8StPrmafCxwpofzJV9Mizb1x32yYo2JE8Gyqa_sFlM",
      other: {
        "msvalidate.01": "5CC872A1985FD683E724A7CBF0779BB1",
      },
    },
    robots: { index: indexable, follow: indexable },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head />
      <body>
        <Script src="/design/navigation.js" strategy="beforeInteractive" />
        <Script src="/assets/lead-context.js?v=20261008-1" strategy="beforeInteractive" />
        <Script src="/site-tracking.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}

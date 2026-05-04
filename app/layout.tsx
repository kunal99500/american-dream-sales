import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "American Dream — The World's Ultimate Destination",
  description: "3M sq ft. 55M visitors. One address. 15 minutes from Manhattan. The most ambitious retail and entertainment destination ever built.",
  keywords: ["American Dream", "retail leasing", "mall NJ", "entertainment venue", "brand sponsorship", "event booking", "East Rutherford"],
  authors: [{ name: "American Dream Commercial" }],
  openGraph: {
    title: "American Dream — The World's Ultimate Destination",
    description: "3M sq ft. 55M annual visitors. 450+ tenants. 15 min from Manhattan. Where brands become icons.",
    url: "https://american-dream-sales.vercel.app",
    siteName: "American Dream",
    type: "website",
    images: [
      {
        url: "https://img.youtube.com/vi/Q6ZOCP7WLMA/maxresdefault.jpg",
        width: 1280,
        height: 720,
        alt: "American Dream — East Rutherford, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "American Dream — The World's Ultimate Destination",
    description: "3M sq ft. 55M annual visitors. The most ambitious destination ever built.",
    images: ["https://img.youtube.com/vi/Q6ZOCP7WLMA/maxresdefault.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

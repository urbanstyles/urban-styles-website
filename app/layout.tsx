import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Book trusted barbers, hairstylists, nail technicians and makeup artists near you.";

export const metadata: Metadata = {
  metadataBase: new URL("https://urbanstyles.app"),
  title: {
    default: "Urban Styles",
    template: "%s | Urban Styles",
  },
  description: siteDescription,
  alternates: {
    canonical: "https://urbanstyles.app",
  },
  openGraph: {
    title: "Urban Styles",
    description: siteDescription,
    url: "https://urbanstyles.app",
    siteName: "Urban Styles",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/urban-styles-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Urban Styles logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Urban Styles",
    description: siteDescription,
    images: ["/urban-styles-logo.jpg"],
    site: "@urbanstylesapp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>

      <GoogleAnalytics gaId="G-R50DFZFE9F" />
    </html>
  );
}
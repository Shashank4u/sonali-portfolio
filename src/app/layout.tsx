import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sonalimandloi.vercel.app"),
  title: "Sonali Mandloi | Digital Marketing Strategist & Content Creator",
  description:
    "Sonali Mandloi is a Digital Marketing Strategist, Content Creator, and Growth Marketing Consultant helping brands grow through data-driven strategies, engaging content, and SEO optimization.",
  keywords: [
    "Digital Marketing Strategist",
    "Content Creator",
    "Growth Marketing Consultant",
    "SEO Optimization",
    "Social Media Marketing",
    "Content Strategy",
    "Sonali Mandloi",
  ],
  authors: [{ name: "Sonali Mandloi" }],
  creator: "Sonali Mandloi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sonalimandloi.vercel.app",
    siteName: "Sonali Mandloi Portfolio",
    title: "Sonali Mandloi | Digital Marketing Strategist & Content Creator",
    description:
      "Helping brands grow through data-driven marketing, engaging content, and growth strategies.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sonali Mandloi - Digital Marketing Strategist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonali Mandloi | Digital Marketing Strategist",
    description: "Turning Content Into Growth",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

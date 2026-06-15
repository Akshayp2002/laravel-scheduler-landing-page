import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const SITE_URL = "https://scheduler.devakshay.app";
const GITHUB_URL = "https://github.com/Akshayp2002/scheduler-list-laravel";
const SITE_NAME = "Scheduler";
const TITLE = "Scheduler — Real-time Laravel Task Monitoring";
const DESCRIPTION =
  "A real-time dashboard for Laravel's task scheduler. Monitor every Artisan command, shell script, and callback. Trigger tasks on demand and watch echo output stream live in the built-in terminal.";

export const metadata: Metadata = {
  metadataBase: new URL("https://scheduler.devakshay.app"),

  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },

  description: DESCRIPTION,

  keywords: [
    "Laravel Scheduler",
    "Cron Monitor",
    "Task Dashboard",
    "Artisan Commands",
    "Laravel Queue",
    "PHP Task Scheduler",
    "Scheduled Jobs",
    "Laravel Dashboard",
    "Open Source",
  ],

  authors: [{ name: "Akshay P", url: GITHUB_URL }],
  creator: "Akshay P",
  publisher: "Akshay P",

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

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
    creator: "@akshayp2002",
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
      <Analytics/>
        <meta name="color-scheme" content="dark" />
        <link rel="canonical" href={SITE_URL} />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}

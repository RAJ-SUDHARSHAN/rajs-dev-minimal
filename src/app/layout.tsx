import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import CookieConsent from "@/components/CookieConsent";
import RB2BTracking from "@/components/RB2BTracking";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raj Sudharshan | Software Engineer",
  description:
    "Software Engineer building production-scale serverless systems on AWS. Specializing in event-driven architectures, real-time data platforms, and infrastructure as code with CDK and Terraform.",
  keywords: [
    "Raj Sudharshan",
    "Raj Sudharshan Vidyalatha Natarajan",
    "Raj Natarajan",
    "Software Engineer",
    "Backend Developer",
    "Cloud Architect",
    "AWS Solutions Architect",
    "Serverless",
    "Lambda",
    "CDK",
    "Terraform",
    "DynamoDB",
    "Event-Driven Architecture",
    "FastAPI",
    "TypeScript",
    "Washington",
    "Bay Area",
  ].join(", "),
  openGraph: {
    title: "Raj Sudharshan | Software Engineer",
    description:
      "Building production-scale serverless systems on AWS. Event-driven architectures, real-time data platforms, and infrastructure as code.",
    url: "https://rajs.dev",
    siteName: "Raj Sudharshan",
    images: [
      {
        url: "/images/og-image.png",
        width: 400,
        height: 400,
        alt: "Raj Sudharshan",
      },
    ],
  },
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <link rel="canonical" href="https://rajs.dev" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <CookieConsent />
        <RB2BTracking />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

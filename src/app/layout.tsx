import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "HyperPulse | Hyper-Scale Your App to Millions",
  description: "Submit your app for hyper-scaling. HyperPulse provides sales acceleration and tools for revenue teams to streamline outreach, engagement, and deal-closing processes.",
  keywords: ["app publishing", "hyper-scaling", "mobile games", "user acquisition", "sales acceleration", "revenue tools"],
  openGraph: {
    title: "HyperPulse | App Publishing Platform",
    description: "Hyper-scale your app to millions of users with our publishing platform and revenue acceleration tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header/Header";
import TanStackProvider from "../components/TanStackProvider/TanStackProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://travel-trucks-5ytyv1hrg-regina11.vercel.app/"),
  title: "TravelTrucks",
  description:
    "Explore available campers, compare features, and book your next adventure.",
  openGraph: {
    title: "TravelTrucks",
    description:
      "Explore available campers, compare features, and book your next adventure.",
    url: `https://travel-trucks-5ytyv1hrg-regina11.vercel.app/`,
    images: [
      {
        url: "/img-background.jpg",
        width: 1200,
        height: 630,
        alt: "Travel truck",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        <TanStackProvider>
          <Header />
          <main>{children}</main>
        </TanStackProvider>
      </body>
    </html>
  );
}

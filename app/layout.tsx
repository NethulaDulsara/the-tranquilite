import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE TRANQUILITÉ - Luxury Villa & Boutique Hotel",
  description: "Experience unparalleled luxury and tranquility at THE TRANQUILITÉ. An exclusive boutique villa offering world-class accommodations, breathtaking views, and exceptional hospitality.",
  keywords: "luxury villa, boutique hotel, luxury accommodation, tranquility, exclusive resort, premium hospitality",
  authors: [{ name: "THE TRANQUILITÉ" }],
  openGraph: {
    title: "THE TRANQUILITÉ - Luxury Villa & Boutique Hotel",
    description: "Experience unparalleled luxury and tranquility at our exclusive boutique villa.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "THE TRANQUILITÉ - Luxury Villa & Boutique Hotel",
    description: "Experience unparalleled luxury and tranquility at our exclusive boutique villa.",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

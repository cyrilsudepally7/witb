import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "WITB | Women in Tech & Business at UT Dallas",
    template: "%s | WITB at UT Dallas",
  },
  description:
    "Women in Tech & Business is a student organization at The University of Texas at Dallas dedicated to empowering women through career development, technical exploration, and business leadership.",
  keywords: [
    "Women in Tech",
    "Women in Business",
    "UT Dallas",
    "Student Organization",
    "Tech Community",
    "Professional Development",
    "Networking",
  ],
  authors: [{ name: "WITB at UT Dallas" }],
  creator: "Women in Tech & Business at UT Dallas",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://witb-utd.vercel.app",
    siteName: "WITB at UT Dallas",
    title: "Women in Tech & Business at UT Dallas",
    description:
      "A community empowering women through career growth, technical exploration, and business leadership.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WITB at UT Dallas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Women in Tech & Business at UT Dallas",
    description:
      "A community empowering women through career growth, technical exploration, and business leadership.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=Playfair+Display:wght@400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream-100 font-sans antialiased">
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

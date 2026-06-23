import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Satisfy } from "next/font/google";
import { SiteLoader } from "@/components/SiteLoader";
import { BackToTopButton } from "@/components/theme/BackToTopButton";
import { CustomScrollbar } from "@/components/theme/CustomScrollbar";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeTransitionOverlay } from "@/components/theme/ThemeTransitionOverlay";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap"
});

const careScript = Satisfy({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-care",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Art & Soul Foundation",
  description:
    "A warm editorial homepage concept for Art & Soul Foundation, a living ecosystem of care."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} ${careScript.variable}`}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <SiteLoader />
          <ThemeTransitionOverlay />
          <CustomScrollbar />
          <BackToTopButton />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

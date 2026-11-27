import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Silkscreen } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { MaterialLoader } from "@/components/layout/material-loader";
import { CommandPalette } from "@/components/layout/command-palette";
import { SiteGuard } from "@/components/layout/site-guard";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FractalDotGrid } from "@/components/ui/fractal-dot-grid";
import { Navbar } from "@/components/layout/navbar";
import { HalftoneWordmarkFooter } from "@/components/layout/halftone-wordmark-footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-pixel",
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FC" },
    { media: "(prefers-color-scheme: dark)", color: "#0D111A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://gdg-rvce.vercel.app"),
  title: {
    default: "GDG on Campus · RV College of Engineering",
    template: "%s · GDG on Campus RVCE",
  },
  description:
    "Discover workshops, study jams, recaps, and the student builders behind GDG on Campus · RV College of Engineering.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "GDG on Campus · RVCE",
    title: "GDG on Campus · RV College of Engineering",
    description:
      "Student-run developer community at RVCE — hands-on AI, Cloud, Android, and Web workshops.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GDG on Campus · RV College of Engineering",
    description:
      "Student-run developer community at RVCE — hands-on AI, Cloud, Android, and Web workshops.",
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
      data-seed="blue"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} ${silkscreen.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-transparent font-sans text-m3-on-surface antialiased selection:bg-m3-primary-container selection:text-m3-on-primary-container">
        <ThemeProvider>
          <SiteGuard />
          <CustomCursor />
          <MaterialLoader />
          <CommandPalette />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-m3-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-m3-on-primary"
          >
            Skip to main content
          </a>
          <FractalDotGrid />
          <Navbar />
          <main id="main-content" className="relative z-10">
            {children}
          </main>
          <div className="relative z-10">
            <HalftoneWordmarkFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

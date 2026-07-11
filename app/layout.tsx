import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/effects/theme-provider";
import { SmoothScrollProvider } from "@/components/effects/smooth-scroll-provider";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { NoiseOverlay } from "@/components/effects/noise-overlay";
import { Spotlight } from "@/components/effects/spotlight";
import { CommandPalette } from "@/components/effects/command-palette";
import { LoadingScreen } from "@/components/effects/loading-screen";
import { personal } from "@/data/personal";

const siteUrl = "https://anirudhsharma.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} — Machine Learning & Generative AI Engineer`,
    template: `%s — ${personal.name}`,
  },
  description: personal.subtitle,
  keywords: [
    "Anirudh Sharma",
    "Machine Learning Engineer",
    "Data Scientist",
    "Generative AI Engineer",
    "AI Engineer",
    "Portfolio",
  ],
  authors: [{ name: personal.name, url: personal.github }],
  openGraph: {
    title: `${personal.name} — Machine Learning & Generative AI Engineer`,
    description: personal.subtitle,
    url: siteUrl,
    siteName: personal.name,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: personal.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — Machine Learning & Generative AI Engineer`,
    description: personal.subtitle,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative antialiased selection:bg-violet-500/30">
        <ThemeProvider>
          <SmoothScrollProvider>
            <LoadingScreen />
            <ScrollProgress />
            <CustomCursor />
            <NoiseOverlay />
            <Spotlight />
            <CommandPalette />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import Measurement from "@/components/Measurement";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { JsonLd } from "@/components/seo/JsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rafayshhh.site"
).replace(/\/+$/, "");

export const viewport: Viewport = {
  themeColor: "#ef4444",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RafayShhh — Software Engineer, Minecraft Mod & Flutter Developer",
    template: "%s | RafayShhh",
  },
  description:
    "Portfolio of Muhammad Abdul Rafay (RafayShhh): creator of Minecraft mods and packs, offline Flutter apps under KreateKode, and local-first AI tools.",
  authors: [{ name: "Muhammad Abdul Rafay (RafayShhh)", url: siteUrl }],
  creator: "RafayShhh",
  publisher: "RafayShhh",
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "RafayShhh — Software Engineer, Minecraft Mod & Flutter Developer",
    description:
      "Explore client-side Minecraft mods (Shhh Brightness Toggle, Shhh Builder), offline Flutter utilities at KreateKode, and open-source AI desktop tools.",
    siteName: "RafayShhh Portfolio",
    images: [
      {
        url: "/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "RafayShhh Portfolio Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RafayShhh — Software Engineer, Minecraft Mod & Flutter Developer",
    description:
      "Explore client-side Minecraft Fabric/Forge mods, offline Flutter mobile apps, and local-first software projects by RafayShhh.",
    creator: "@RafayShhh",
    images: ["/images/banner.jpg"],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "hi90QEQQqI46M52CioJaT2DxmnST80qikaK87kS4dJQ",
    other: {
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : {}),
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`font-sans`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};(()=>{let t;try{t=localStorage.getItem('rafayshhh-theme')}catch{}let d=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light'})()`,
          }}
        />
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
        <JsonLd type="person" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <Measurement />
        </ThemeProvider>
      </body>
    </html>
  );
}

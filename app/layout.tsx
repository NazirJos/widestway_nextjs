import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://widestway.org.ng";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Widestway | Islamic Knowledge & Education",
    template: "%s | Widestway",
  },
  description:
    "Discover Islamic knowledge and education at Widestway. Explore schools, library resources, media, and orphanage support rooted in Islamic values.",
  applicationName: "Widestway",
  keywords: [
    "Widestway",
    "Islamic education",
    "Islamic knowledge",
    "Islamic schools",
    "Quran",
    "Islamic library",
    "Islamic media",
    "orphanage support",
    "Islamic charity",
  ],
  authors: [{ name: "Widestway" }],
  creator: "Widestway",
  publisher: "Widestway",
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Widestway | Islamic Knowledge & Education",
    description:
      "Discover Islamic knowledge and education at Widestway. Explore schools, library resources, media, and orphanage support rooted in Islamic values.",
    type: "website",
    locale: "en_US",
    siteName: "Widestway",
    url: baseUrl,
    images: [
      {
        url: "/assets/hero-road.jpg",
        width: 1920,
        height: 1280,
        alt: "The widest way leading to paradise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Widestway | Islamic Knowledge & Education",
    description: "Discover Islamic knowledge and education at Widestway.",
    images: ["/assets/hero-road.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

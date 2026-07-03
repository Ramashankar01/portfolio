import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { personal } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const siteUrl = "https://ramashankarpanday.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${personal.name} | ${personal.role}`,
  description: personal.subtitle,
  keywords: [
    "Rama Shankar Panday",
    "Full-Stack Developer",
    "Cybersecurity",
    "AI/ML",
    "Next.js Developer",
    "Computer Science Engineer",
    "Portfolio",
  ],
  authors: [{ name: personal.name, url: personal.github }],
  openGraph: {
    title: `${personal.name} | ${personal.role}`,
    description: personal.subtitle,
    url: siteUrl,
    siteName: personal.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} | ${personal.role}`,
    description: personal.subtitle,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} ${jbMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, Azeret_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const wagram = localFont({
  src: "../../public/fonts/Wagram_Light.woff2",
  variable: "--font-wagram",
  weight: "400",
  display: "swap",
});

const azeretMono = Azeret_Mono({
  variable: "--font-azeret-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ordexe - Your online store, with orders on WhatsApp",
  description:
    "Launch a mobile-friendly online store in minutes, manage your catalog, and receive customer orders directly in your WhatsApp inbox, with no commissions or transaction fees.",
};

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${wagram.variable} ${azeretMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans overflow-x-clip selection:bg-accent selection:text-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

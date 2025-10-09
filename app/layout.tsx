import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

const minecraftia = localFont({
  src: [
    {
      path: "../public/mcextended.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/mcextendeditalic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/mcextendedbold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/mcextendedbolditalic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-minecraftia",
  display: "swap",
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Potio",
  description: "Minecraft potion recipe book.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${minecraftia.variable} ${geistSans.variable} ${geistMono.variable} antialiased font-pixel min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <header className="border-border border-b px-8 py-6 flex flex-row justify-between items-center">
            <span className="text-2xl">Potio</span>
            <ThemeToggle />
          </header>
          <main className="p-8 grow">{children}</main>
          <footer className="border-border border-t px-8 py-6 flex flex-row justify-between items-center">
            <span>[TODO]</span>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

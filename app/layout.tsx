import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";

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
            <div className="flex flex-row gap-4">
              <Link href="/" className="text-xl font-bold">
                Potio
              </Link>
              <div className="w-px bg-border h-8"></div>
              <Link href="/guessingGame" className="text-xl">
                Potion IDing game
              </Link>
              <div className="w-px bg-border h-8"></div>
              <Link href="/generalInfo" className="text-xl">
                General Brewing Info
              </Link>
            </div>
            <ThemeToggle />
          </header>
          <main className="p-8 grow">{children}</main>
          <footer className="border-border border-t px-8 py-6 flex flex-row justify-between items-center">
            <p>
              Made with{" "}
              <span className="animate-pulse text-red-800 [animation-duration:3s]">
                ❤
              </span>{" "}
              by{" "}
              <a
                href="https://github.com/pythonatsea"
                className="text-blue-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit pythonatsea's GitHub profile (opens in new tab)"
              >
                pythonatsea
              </a>
            </p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

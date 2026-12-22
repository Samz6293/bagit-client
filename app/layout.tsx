import type { Metadata } from "next";
import { Figtree, League_Spartan } from "next/font/google";
import { ThemeProvider } from "next-themes";
import MotionProvider from "@/components/shared/MotionProvider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// body text (font-sans)
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

// headings, card titles, big prices (font-heading)
const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bagit",
  description: "Bag it. We’ll take it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${leagueSpartan.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <MotionProvider>
            {children}
          </MotionProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ContactDialogProvider } from "@/components/providers/contact-dialog-provider";
import { ScrollProgress } from "@/components/animations/scroll-progress";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans"
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carlos-soriano-portfolio.example"),
  title: {
    default: "Carlos Soriano | Full Stack Engineer",
    template: "%s | Carlos Soriano"
  },
  description:
    "Full stack engineer crafting resilient web platforms, modern UI, and DevOps automation for growth-minded teams.",
  openGraph: {
    title: "Carlos Soriano | Full Stack Engineer",
    description:
      "Portfolio of Carlos Soriano—Metrobank full stack engineer specializing in React, Next.js, LoopBack.js, and DevOps.",
    url: "https://carlos-soriano-portfolio.example",
    siteName: "Carlos Soriano Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlos Soriano | Full Stack Engineer",
    description:
      "Portfolio of Carlos Soriano—product-focused engineer building seamless web experiences across the stack."
  },
  keywords: [
    "Carlos Soriano",
    "Full Stack Engineer",
    "React",
    "Next.js",
    "DevOps",
    "Metrobank",
    "Portfolio"
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${sans.variable} ${display.variable} bg-background text-foreground antialiased`}
      >
        <ThemeProvider>
          <ContactDialogProvider>
            <ScrollProgress />
            <div className="fixed inset-0 -z-10">
              <div className="app-backdrop" />
            </div>
            {children}
          </ContactDialogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

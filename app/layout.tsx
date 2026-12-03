import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { firm } from "@/lib/content/firm"
import { siteDefaults } from "@/lib/site"
import { cn } from "@/lib/utils"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const { seoTitle: title, seoDescription: description } = siteDefaults

/** The defaults. The public pages take their title and description from Stjerne Editor (app/(site)/layout.tsx). */
export const metadata: Metadata = {
  metadataBase: new URL(firm.url),
  title: {
    default: title,
    template: `%s · ${firm.name}`,
  },
  description,
  applicationName: firm.name,
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: firm.name,
    title,
    description,
    images: [
      {
        url: "/media/hero-gluggelokka.jpg",
        width: 2904,
        height: 1440,
        alt: "Gatemiljø med småhus og gangveier i Henrik Ibsens Gate, Kongsberg",
      },
    ],
  },
}

/**
 * Fonts, global CSS, the theme and the metadata every page starts from. The public pages get their header,
 * footer, settings and Google data from components/site-chrome.tsx (app/(site)/layout.tsx and app/not-found.tsx),
 * so Stjerne Editor (app/stjerne-editor) gets the whole window.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="nb"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, geist.variable, instrumentSerif.variable, "font-sans")}
    >
      <body>
        <ThemeProvider defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Montserrat, Crimson_Text } from "next/font/google"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const crimson = Crimson_Text({
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
  weight: ["400", "600", "700"],
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

const playfair = { variable: "--font-playfair" }; // Declaring the playfair variable

export const metadata: Metadata = {
  title: "VOX Studios",
  description: "VOX Studios — professional recording, mixing, and mastering in a refined black-and-white aesthetic.",
  icons: {
    icon: "/favicon.ico",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <script key="gtag-lib" async src="https://www.googletagmanager.com/gtag/js?id=G-7XL7021M43"></script>
        <script
          key="gtag-init"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-7XL7021M43');
            `,
          }}
        />
      </head>
      <body className={`${cormorant.variable} ${crimson.variable} ${montserrat.variable} bg-black text-white`}>{children}</body>
    </html>
  )
}

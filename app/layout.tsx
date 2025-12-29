import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { SplashScreen } from "@/components/splash-screen"
import { ScrollToTop } from "@/components/scroll-to-top"
import { PageViewTracker } from "@/components/page-view-tracker"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://terravera.vercel.app"),
  title: "Beranda | KKM Unggulan Fakultatif",
  description:
    "Laman Jejak Pengabdian Masyarakat UIN Maulana Malik Ibrahim Malang 2026 di Desa Sukodadi.",
  keywords: ["KKM", "Kuliah Kerja Mahasiswa", "Sains dan Teknologi", "UIN Maulana Malik Ibrahim Malang", "Pengabdian Masyarakat", "Sukodadi"],
  authors: [{ name: "Tim KKM Unggulan Fakultatif" }],
  verification: {
    google: "R4K7l2EBkxb7uDA-UwLQzO7QEZEPib_mfgaaz3_04f4",
  },
  openGraph: {
    title: "Beranda | KKM Unggulan Fakultatif",
    description: "Laman Jejak Pengabdian Masyarakat UIN Maulana Malik Ibrahim Malang 2026 di Desa Sukodadi",
    type: "website",
    images: [
      {
        url: "/main/dark.webp",
        width: 192,
        height: 192,
        alt: "KKM Unggulan Fakultatif",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/main/favicon.ico", sizes: "any" },
      { url: "/main/favicon-16x16.webp", sizes: "16x16", type: "image/webp" },
      { url: "/main/favicon-32x32.webp", sizes: "32x32", type: "image/webp" },
    ],
    apple: { url: "/main/apple-icon.webp", type: "image/webp" },
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/main/android-chrome-192x192.webp",
        sizes: "192x192",
        type: "image/webp",
      },
      {
        rel: "android-chrome-512x512",
        url: "/main/android-chrome-512x512.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  },
  generator: "terravera",
}

export const viewport: Viewport = {
  themeColor: "#232f47",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Google Site Verification */}
        <link rel="alternate" href="/googleacb35677eab4915e.html" />
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W6X44WLG');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-6G8LT1R188"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-6G8LT1R188');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <PageViewTracker />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W6X44WLG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider>
          <SplashScreen />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

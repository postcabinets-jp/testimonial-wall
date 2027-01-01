import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "Testimonial Wall | POSTCABINETS",
  description: "Collect customer testimonials, approve them, and embed them on your site. お客様の声を集め、承認した物をサイトに載せるアプリです。",
  openGraph: {
    title: "Testimonial Wall",
    description: "Collect customer testimonials, approve them, and embed them on your site. お客様の声を集め、承認した物をサイトに載せるアプリです。",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}

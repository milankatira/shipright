import "./globals.css";
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const viewport: Viewport = { themeColor: '#7480ff' }

export const metadata: Metadata = {
    title: 'Shipright - User Feedback & Feature Voting Platform',
    description: 'Collect feedback, prioritize features, and make data-driven product decisions. Transform user insights into impactful product improvements.',
    keywords: 'user feedback, feature voting, product management, customer feedback',
    authors: [{ name: 'Shipright' }],
    creator: 'Shipright',
    publisher: 'Shipright',
    applicationName: 'Shipright',
    generator: 'Next.js',
    robots: 'index, follow',
    icons: {
      icon: {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    },
    openGraph: {
      type: 'website',
      title: 'Shipright - User Feedback & Feature Voting Platform',
      description: 'Collect feedback, prioritize features, and make data-driven product decisions.',
    },
    twitter: { card: 'summary' },
  }

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={inter.variable}>
            <body className="bg-gray-100">
                <ClerkProvider>
                    <Toaster/>
                    {children}
                </ClerkProvider>
            </body>

        </html>
    )
}

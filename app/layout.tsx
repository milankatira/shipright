import "./globals.css";
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from "@/components/ui/toaster"

const inter = localFont({
    src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
    variable: '--font-inter',
    weight: '100 900',
})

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
            <body>
                <ClerkProvider
                    signInUrl="/sign-in"
                    signUpUrl="/sign-up"
                    afterSignOutUrl="/"
                    appearance={{
                        layout: { unsafe_disableDevelopmentModeWarnings: true },
                        variables: {
                            colorPrimary: '#181C31',
                            colorText: '#181C31',
                            borderRadius: '0.625rem',
                            fontFamily: 'var(--font-inter), sans-serif',
                        },
                    }}
                >
                    <Toaster/>
                    {children}
                </ClerkProvider>
            </body>

        </html>
    )
}

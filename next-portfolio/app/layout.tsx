import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-geist' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: { default: 'Jaydev Kale | Portfolio', template: '%s | Jaydev Kale' },
  description: 'Personal portfolio of Jaydev Kale, a data science and software engineering student.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${inter.variable}`}><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  )
}

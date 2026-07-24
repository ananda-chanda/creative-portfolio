import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ananda Chanda',
  description: 'annda chanda portfolio',
  generator: 'anand',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

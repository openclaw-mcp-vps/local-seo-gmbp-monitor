import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GMB Profile Monitor — Protect Your Google My Business Listing',
  description: 'Monitor Google My Business profile changes in real time. Get instant alerts for unauthorized edits, review spam, and info changes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0d9bdd22-3c3b-4d07-9575-b85add519fda"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

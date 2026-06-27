import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cooking To-Do List AI',
  description: 'AI-powered meal planning and cooking to-do list generator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Cormorant_Garamond, Great_Vibes, Lora } from 'next/font/google'
import { invitation } from '@/invitation'
import './globals.css'

const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['300', '400', '500'] })
const greatVibes = Great_Vibes({ variable: '--font-great-vibes', subsets: ['latin'], weight: '400' })
const lora = Lora({ variable: '--font-lora', subsets: ['latin'] })

export const metadata: Metadata = {
  title: `${invitation.names.text} · You're Invited`,
  description: invitation.welcome.body,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${greatVibes.variable} ${lora.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}

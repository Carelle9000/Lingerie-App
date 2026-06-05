import type { Metadata } from 'next'
import { Playfair_Display, Raleway, Lato, Cormorant_Garamond } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/contact/WhatsAppButton'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-raleway',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-lato',
  weight: ['300', '400', '700'],
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Élégance Lingerie — Mode Intime Premium & Inclusive',
    template: '%s | Élégance Lingerie',
  },
  description:
    'Boutique lingerie premium, inclusive et discrète. Collections du XS au 5XL+, bonnets A à H. Livraison neutre garantie. Soutiens-gorge, culottes, ensembles et nuisettes de qualité.',
  keywords: [
    'lingerie premium',
    'lingerie grande taille',
    'lingerie inclusive',
    'soutien-gorge',
    'lingerie discrète',
    'livraison discrète lingerie',
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Élégance Lingerie',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${playfairDisplay.variable} ${raleway.variable} ${lato.variable} ${cormorantGaramond.variable}`}
    >
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}

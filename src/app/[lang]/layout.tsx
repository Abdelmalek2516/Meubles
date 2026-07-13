import type { Metadata } from 'next'
import '../globals.css'
import { CartProvider } from '@/context/CartContext'

export const metadata: Metadata = {
  title: 'Meubles Luxe',
  description: 'A premium furniture demo',
}

export async function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'ar' }]
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const resolvedParams = await params
  const lang = resolvedParams.lang
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  
  return (
    <html lang={lang} dir={dir}>
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}

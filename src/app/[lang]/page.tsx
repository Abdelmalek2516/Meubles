import { getDictionary } from '@/getDictionary'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ProductShowcase from '@/components/ProductShowcase'

export default async function Home({ params }: { params: Promise<{ lang: 'fr' | 'ar' }> }) {
  const resolvedParams = await params
  const lang = resolvedParams.lang
  const dict = await getDictionary(lang)

  return (
    <main>
      <Navbar dict={dict} lang={lang} />
      <Hero dict={dict} lang={lang} />
      <ProductShowcase dict={dict} />
    </main>
  )
}

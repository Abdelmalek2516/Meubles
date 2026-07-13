'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { usePathname, useRouter } from 'next/navigation'

export default function Navbar({ dict, lang }: { dict: any, lang: string }) {
  const { items } = useCart()
  const pathname = usePathname()
  const router = useRouter()

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const toggleLanguage = () => {
    const newLang = lang === 'fr' ? 'ar' : 'fr'
    const newPath = pathname.replace(`/${lang}`, `/${newLang}`)
    router.push(newPath)
  }

  return (
    <header className="navbar">
      <div className="container">
        <Link href={`/${lang}`} className="nav-logo">
          MEUBLES LUXE
        </Link>
        
        <nav className="nav-links">
          <Link href={`/${lang}`}>{dict.nav.home}</Link>
          <Link href={`/${lang}`}>{dict.nav.shop}</Link>
          <Link href={`/${lang}`}>{dict.nav.contact}</Link>
        </nav>

        <div className="nav-actions">
          <button onClick={toggleLanguage} className="btn btn-outline" style={{ padding: '8px 16px' }}>
            {lang === 'fr' ? 'عربي' : 'FR'}
          </button>
          
          <Link href={`/${lang}/checkout`} className="cart-icon" aria-label="Cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}

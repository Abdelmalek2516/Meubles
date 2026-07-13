'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import Navbar from '@/components/Navbar'

export default function CheckoutPage({ params }: { params: Promise<{ lang: 'fr' | 'ar' }> }) {
  const resolvedParams = use(params)
  const lang = resolvedParams.lang
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const [dict, setDict] = useState<any>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    import(`@/dictionaries/${lang}.json`).then(module => {
      setDict(module.default)
    })
  }, [lang])

  if (!dict) return null

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSuccess(true)
    clearCart()
    setTimeout(() => {
      router.push(`/${lang}`)
    }, 3000)
  }

  return (
    <main>
      <Navbar dict={dict} lang={lang} />
      
      <div className="section" style={{ backgroundColor: 'var(--background)', minHeight: 'calc(100vh - 80px)' }}>
        <div className="container">
          <div className="checkout-wrapper">
            
            {isSuccess ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px' }}>
                <h2 style={{ color: 'var(--secondary)', fontSize: '2.5rem', marginBottom: '20px' }}>
                  {dict.checkout.success}
                </h2>
                <p>Redirection...</p>
              </div>
            ) : (
              <>
                <div className="checkout-form">
                  <h2>{dict.checkout.title}</h2>
                  <form onSubmit={handleCheckout}>
                    <div className="form-group">
                      <label className="form-label">{lang === 'fr' ? 'Nom complet' : 'الاسم الكامل'}</label>
                      <input type="text" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'fr' ? 'Téléphone' : 'رقم الهاتف'}</label>
                      <input type="tel" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'fr' ? 'Adresse de livraison' : 'عنوان التوصيل'}</label>
                      <input type="text" className="form-control" required />
                    </div>

                    <h3 style={{ marginTop: '40px', marginBottom: '16px' }}>{dict.checkout.payment_method}</h3>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input type="radio" name="payment" value="cash" defaultChecked />
                        <span>{dict.checkout.cash}</span>
                      </label>
                      <label className="radio-label">
                        <input type="radio" name="payment" value="plan" />
                        <span>{dict.checkout.plan}</span>
                      </label>
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '32px' }}>
                      {dict.checkout.confirm}
                    </button>
                  </form>
                </div>

                <div className="checkout-summary">
                  <h2>{lang === 'fr' ? 'Votre Panier' : 'سلة التسوق'}</h2>
                  {items.map(item => (
                    <div key={item.id} className="summary-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <img src={item.image} alt={dict.products[item.nameKey]} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: '500' }}>{dict.products[item.nameKey]}</div>
                          <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Qt: {item.quantity}</div>
                        </div>
                      </div>
                      <div style={{ fontWeight: '600' }}>
                        {item.price * item.quantity} €
                      </div>
                    </div>
                  ))}
                  
                  <div className="summary-total">
                    <span>{dict.checkout.total}</span>
                    <span style={{ color: 'var(--secondary)' }}>{total} €</span>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </main>
  )
}

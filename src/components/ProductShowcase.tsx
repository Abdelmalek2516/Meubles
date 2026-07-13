'use client'

import { useCart, Product } from '@/context/CartContext'

const mockProducts = [
  {
    id: '1',
    nameKey: 'sofa',
    price: 1299,
    image: '/images/product_sofa_1783968526040.png'
  },
  {
    id: '2',
    nameKey: 'armchair',
    price: 599,
    image: '/images/product_armchair_1783968534969.png'
  },
  {
    id: '3',
    nameKey: 'table',
    price: 1899,
    image: '/images/product_table_1783968544449.png'
  }
]

export default function ProductShowcase({ dict }: { dict: any }) {
  const { addToCart } = useCart()

  return (
    <section id="products" className="section">
      <div className="container">
        <h2 className="section-title">{dict.products.title}</h2>
        
        <div className="products-grid">
          {mockProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-img-wrapper">
                <img src={product.image} alt={dict.products[product.nameKey]} className="product-img" />
              </div>
              <div className="product-info">
                <h3 className="product-name">{dict.products[product.nameKey]}</h3>
                <div className="product-price">{product.price} €</div>
                <button 
                  onClick={() => addToCart(product)}
                  className="btn btn-outline"
                >
                  {dict.products.add_to_cart}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Hero({ dict, lang }: { dict: any, lang: string }) {
  return (
    <section className="hero">
      <img 
        src="/images/hero_banner_1783968517790.png" 
        alt="Hero Background" 
        className="hero-bg"
      />
      <div className="hero-overlay"></div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-subtitle">{dict.hero.subtitle}</div>
          <h1 className="hero-title">{dict.hero.title}</h1>
          <p className="hero-desc">{dict.hero.description}</p>
          <a href="#products" className="btn btn-secondary">{dict.hero.cta}</a>
        </div>
      </div>
    </section>
  )
}

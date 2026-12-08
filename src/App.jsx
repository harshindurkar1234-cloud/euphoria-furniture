import { useState } from 'react'
import { ArrowRight, Menu, Search, ShoppingBag, X } from 'lucide-react'

const products = [
  { name: 'Sculpted Lounge Chair', category: 'Seating', price: '$1,290', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Arc Walnut Table', category: 'Tables', price: '$2,180', image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85' },
  { name: 'Cloud Modular Sofa', category: 'Seating', price: '$3,450', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85' },
]

const categories = ['Seating', 'Tables', 'Lighting', 'Objects']

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <header className="nav">
        <button className="icon-button menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={20} strokeWidth={1.5} />
        </button>
        <a className="brand" href="#top" aria-label="Euphoria home">EUPHORIA</a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#collections">Collections</a>
          <a href="#about">Our story</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Search"><Search size={20} strokeWidth={1.5} /></button>
          <button className="icon-button bag-button" aria-label="Shopping bag"><ShoppingBag size={20} strokeWidth={1.5} /><span>0</span></button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <button className="icon-button close-button" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X size={24} /></button>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
        </div>
      )}

      <section className="hero" id="top">
        <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90" alt="Warm contemporary living room furnished with sculptural furniture" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p>Collection 2026</p>
          <h1>Form follows feeling.</h1>
          <a className="text-link" href="#collections">Explore the collection <ArrowRight size={18} /></a>
        </div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow">At Euphoria</p>
        <h2>We create furniture for the quiet moments that make a house feel like yours.</h2>
      </section>

      <section className="collections" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The catalogue</p>
            <h2>New arrivals</h2>
          </div>
          <a className="text-link dark" href="#all">View all pieces <ArrowRight size={18} /></a>
        </div>

        <div className="category-row">
          {categories.map((category) => <button key={category}>{category}</button>)}
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image"><img src={product.image} alt={product.name} /></div>
              <div className="product-info">
                <div><p>{product.category}</p><h3>{product.name}</h3></div>
                <p className="price">{product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="feature" id="journal">
        <div className="feature-image">
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=90" alt="Elegant neutral interior" />
        </div>
        <div className="feature-copy">
          <p class="eyebrow">The design journal</p>
          <h2>Living with less, beautifully.</h2>
          <p>Discover our approach to creating calm, expressive interiors through natural materials and enduring forms.</p>
          <a className="text-link dark" href="#story">Read the story <ArrowRight size={18} /></a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">EUPHORIA</a>
        <p>Thoughtful furniture for everyday life.</p>
        <div className="footer-links"><a href="#instagram">Instagram</a><a href="#privacy">Privacy</a><a href="mailto:hello@euphoriastudio.com">Contact</a></div>
      </footer>
    </main>
  )
}

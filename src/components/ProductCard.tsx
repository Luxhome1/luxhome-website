import { Link } from 'react-router-dom'
import type { Product } from '../data/products'

export function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product) => void }) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image">
      <img src={product.image} alt={product.name} loading="lazy" />
      {product.badge && <span className="badge">{product.badge}</span>}
    </Link>
    <div className="product-body">
      <span className="category-label">{product.category}</span>
      <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
      {product.saleType === 'fixed' && !product.price ? <p className="price">قیمت برای تأیید نهایی نشده است</p> : null}
      {product.saleType === 'fixed' && product.price ? <p className="price">{new Intl.NumberFormat('fa-IR').format(product.price)} تومان</p> : null}
      {product.saleType === 'quote' && <p className="quote-price">فروش و اجرا بر اساس استعلام</p>}
      {product.saleType === 'fixed'
        ? <button className="button secondary" onClick={() => onAdd(product)} disabled={product.stock === 'unavailable'}>افزودن به سبد</button>
        : <Link className="button secondary" to="/quote">استعلام قیمت</Link>}
    </div>
  </article>
}

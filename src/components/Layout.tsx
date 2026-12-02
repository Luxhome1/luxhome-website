import { Link } from 'react-router-dom'
import { brand } from '../config/brand'

export function Header({ cartCount }: { cartCount: number }) {
  return <>
    <div className="topbar">خدمات در قلعه‌گنج، کرمان و مناطق اطراف</div>
    <header className="header">
      <Link to="/" className="brand" aria-label="صفحه اصلی لوکس هوم">
        <span className="brand-mark" aria-hidden="true">LH</span>
        <span><strong>Lux Home</strong><small>لوکس هوم</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="منوی اصلی">
        <Link to="/shop">فروشگاه</Link>
        <Link to="/categories">دسته‌بندی‌ها</Link>
        <Link to="/projects">نمونه‌کارها</Link>
        <Link to="/magazine">مجله</Link>
        <Link to="/about">درباره ما</Link>
      </nav>
      <div className="header-actions">
        <Link className="icon-link" to="/shop?q=" aria-label="جست‌وجو">جست‌وجو</Link>
        <Link className="cart-link" to="/cart">سبد <b>{cartCount}</b></Link>
      </div>
    </header>
  </>
}

export function Footer() {
  const socials = ['Instagram', 'Telegram', 'Bale', 'Aparat', 'Rubika', 'YouTube']
  return <footer className="footer">
    <div>
      <strong className="footer-name">Lux Home | لوکس هوم</strong>
      <p>{brand.slogan}</p>
      <p>محدوده خدمات: {brand.serviceArea}</p>
    </div>
    <div>
      <strong>تماس</strong>
      <a href={`tel:${brand.phone}`}>{brand.phone}</a>
      <a href={`mailto:${brand.email}`}>{brand.email}</a>
    </div>
    <div>
      <strong>شبکه‌های اجتماعی</strong>
      <p>@{brand.handle}</p>
      <p className="socials">{socials.join(' · ')}</p>
    </div>
  </footer>
}

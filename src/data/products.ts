export type Product = {
  id: number
  name: string
  category: string
  image: string
  price?: number
  saleType: 'fixed' | 'quote'
  badge?: string
  description: string
  code: string
  stock?: 'available' | 'unavailable' | 'unknown'
  specs: Record<string, string>
}

export const categories = [
  { name: 'کاغذدیواری', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80' },
  { name: 'آینه دکوراتیو', image: 'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=80' },
  { name: 'ماربل شیت و دیوارپوش', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80' },
  { name: 'کفپوش و قرنیز', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80' },
]

export const products: Product[] = [
  { id: 1, name: 'کاغذدیواری مدرن آرام', category: 'کاغذدیواری', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85', saleType: 'quote', badge: 'نمونه آزمایشی', description: 'طرح نمونه برای نمایش امکان سفارش و اجرای کاغذدیواری. قیمت و موجودی بدون تأیید برند نهایی نشده است.', code: 'LH-WP-001', stock: 'unknown', specs: { جنس: 'برند در زمان استعلام اعلام می‌شود', کاربرد: 'دیوار داخلی', نیازمندی: 'اندازه‌گیری و اجرای حرفه‌ای' } },
  { id: 2, name: 'آینه قاب طلایی نمونه', category: 'آینه دکوراتیو', image: 'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=85', saleType: 'fixed', price: 0, badge: 'قیمت نامشخص', description: 'نمونه طراحی آینه دکوراتیو آزمایشی؛ برای تعیین ابعاد، نوع آینه و قیمت دقیق استعلام دهید.', code: 'LH-MR-002', stock: 'unknown', specs: { وضعیت: 'نمونه آزمایشی', آینه: 'دودی یا ساده قابل سفارش', نصب: 'با هماهنگی' } },
  { id: 3, name: 'ماربل شیت طرح سنگ', category: 'ماربل شیت و دیوارپوش', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85', saleType: 'quote', badge: 'نمونه آزمایشی', description: 'نمونه بسته محصول برای طراحی نمای داخلی؛ انتخاب مدل و برآورد متراژ با استعلام هماهنگ می‌شود.', code: 'LH-MS-003', stock: 'unknown', specs: { کاربرد: 'دیوارپوش داخلی', متراژ: 'با اندازه‌گیری تعیین می‌شود', اجرا: 'مشاوره و نصب' } },
  { id: 4, name: 'کفپوش چوبی روشن', category: 'کفپوش و قرنیز', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85', saleType: 'quote', badge: 'نمونه آزمایشی', description: 'داده نمایشی محصول برای طراحی فروشگاه؛ موجودی، برند و قیمت باید توسط Lux Home تأیید شود.', code: 'LH-FL-004', stock: 'unknown', specs: { کاربرد: 'داخل ساختمان', اندازه: 'متناسب با پروژه', نصب: 'قابل استعلام' } },
]

import { useEffect, useState } from 'react'
import type { Product } from '../data/products'

export function useCart() {
  const [cart, setCart] = useState<Product[]>(() => {
    try { return JSON.parse(localStorage.getItem('luxhome-cart') || '[]') } catch { return [] }
  })
  useEffect(() => localStorage.setItem('luxhome-cart', JSON.stringify(cart)), [cart])
  const add = (product: Product) => setCart(current => current.find(p => p.id === product.id) ? current : [...current, product])
  const remove = (id: number) => setCart(current => current.filter(p => p.id !== id))
  const clear = () => setCart([])
  return { cart, add, remove, clear }
}

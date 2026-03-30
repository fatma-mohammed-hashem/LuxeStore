import { useState, useEffect } from 'react';
import type { Product } from '@/context/CartContext';
import productsData from '@/data/products.json';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(productsData as Product[]);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const categories = [...new Set(products.map(p => p.category))];

  return { products, loading, categories };
}

export function useProduct(id: number) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const found = (productsData as Product[]).find(p => p.id === id) || null;
      setProduct(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  return { product, loading };
}

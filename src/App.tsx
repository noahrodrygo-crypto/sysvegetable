import { useEffect, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { HeroSection } from './components/HeroSection';
import { LogosFooterSection } from './components/LogosFooterSection';
import { Navbar } from './components/Navbar';
import { OrderSummarySection } from './components/OrderSummarySection';
import { CartItem, CatalogItem, Category, FilterCategory, UnitOption } from './data/catalog';

const CART_STORAGE_KEY = 'ssy_produce_order_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted iframe contexts.
    }
  }, [cart]);

  const handleQuickFilter = (category: Category) => {
    setSelectedCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddItem = (item: CatalogItem, qty: number, unit: UnitOption) => {
    const lineId = `${item.name}__${unit}`;
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === lineId);
      if (existing) {
        return prev.map((entry) =>
          entry.id === lineId ? { ...entry, qty: +(entry.qty + qty).toFixed(2) } : entry
        );
      }
      return [...prev, { id: lineId, name: item.name, qty, unit }];
    });
  };

  const handleUpdateQty = (id: string, qty: number) => {
    setCart((prev) => prev.map((entry) => (entry.id === id ? { ...entry, qty } : entry)));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar cartCount={cart.length} />
      <main>
        <HeroSection onQuickFilter={handleQuickFilter} />
        <CatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddItem={handleAddItem}
        />
        <OrderSummarySection
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
        <LogosFooterSection />
      </main>
    </div>
  );
}

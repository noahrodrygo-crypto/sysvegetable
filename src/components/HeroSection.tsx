import {
  Building2,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Store,
  Truck,
  UtensilsCrossed,
  Hotel,
  Soup,
} from 'lucide-react';
import { Category, PRIMARY_PHONE, PRIMARY_WA_NUMBER } from '../data/catalog';

interface HeroSectionProps {
  onQuickFilter: (category: Category) => void;
}

const CATEGORY_CIRCLES: {
  label: string;
  category: Category;
  emoji: string;
  bgClass: string;
}[] = [
  { label: 'Fresh Vegetables', category: 'Fresh Vegetables', emoji: '🥬', bgClass: 'bg-[#3bb54a]' },
  { label: 'Fresh Fruits', category: 'Fresh Fruits', emoji: '🍎', bgClass: 'bg-[#f58220]' },
  { label: 'Leafy Vegetables', category: 'Leafy & Herbs', emoji: '🌿', bgClass: 'bg-[#0f6b36]' },
  { label: 'Seasonal & Exotic', category: 'Exotic & Seasonal', emoji: '🍒', bgClass: 'bg-[#e1262c]' },
  { label: 'Bulk & Wholesale Orders', category: 'Raw & Essentials', emoji: '📦', bgClass: 'bg-[#1d57a6]' },
];

const CLIENT_TYPES = [
  { label: 'Restaurants', Icon: UtensilsCrossed },
  { label: 'Hotels', Icon: Hotel },
  { label: 'Supermarkets', Icon: ShoppingCart },
  { label: 'Caterers', Icon: Soup },
  { label: 'Shops', Icon: Store },
  { label: 'Businesses', Icon: Building2 },
];

export function HeroSection({ onQuickFilter }: HeroSectionProps) {
  const quoteUrl = `https://wa.me/${PRIMARY_WA_NUMBER}?text=${encodeURIComponent(
    'Hello SSY Vegetables & Fruits, I would like to request a quotation.'
  )}`;

  return (
    <div className="no-print">
      <section className="border-b border-[#d9ece0] bg-gradient-to-b from-[#effaf3] to-[#e7f6ed] py-10">
        <div className="mx-auto w-full max-w-[1220px] px-6">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-800 px-4 py-1.5 text-[0.84rem] font-bold text-white">
              <Sprout className="h-4 w-4" aria-hidden="true" />
              Fresh Produce &bull; Stronger Businesses
            </span>
            <span className="rounded-full border border-[#d3e5da] bg-white px-4 py-1.5 text-[0.84rem] font-bold text-green-800">
              SSY Vegetables &amp; Fruits Suppliers
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <h1 className="mb-4 text-[clamp(2.2rem,4.3vw,3.35rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-green-900">
                SSY Vegetables &amp; Fruits Suppliers
              </h1>
              <p className="mb-7 max-w-[680px] text-[1.12rem] font-medium text-ink">
                <strong className="font-bold text-green-700">Freshness You Can Trust</strong> | Quality You Can Count On &mdash; Direct Farm-Fresh Delivery Across Bangalore.
              </p>

              <div className="mb-8 flex flex-wrap gap-5 sm:gap-6">
                {CATEGORY_CIRCLES.map((item) => (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() => onQuickFilter(item.category)}
                    className="group flex w-[92px] cursor-pointer flex-col items-center text-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
                  >
                    <span
                      className={`mb-2 flex h-[58px] w-[58px] items-center justify-center rounded-full text-2xl text-white shadow-[0_6px_14px_rgba(0,0,0,0.1)] ${item.bgClass}`}
                    >
                      {item.emoji}
                    </span>
                    <span className="text-[0.82rem] font-bold leading-snug text-ink group-hover:text-green-800">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center rounded-full border-2 border-green-800 bg-green-800 px-6 py-3 text-[0.96rem] font-bold text-white transition-colors hover:border-green-900 hover:bg-green-900"
                >
                  Browse All Items &amp; Order
                </a>
                <a
                  href="#order-summary"
                  className="inline-flex items-center justify-center rounded-full border-2 border-green-800 bg-white px-6 py-3 text-[0.96rem] font-bold text-green-800 transition-colors hover:bg-green-100"
                >
                  Bulk Supply &amp; Quotations
                </a>
              </div>
            </div>

            <div className="flex flex-row flex-wrap items-center justify-start gap-4 lg:flex-col lg:items-end">
              <div className="rounded-[6px_32px_6px_32px] bg-gradient-to-br from-[#1b8c42] to-[#0d632c] px-7 py-5 text-center text-base font-extrabold leading-snug text-white shadow-[0_10px_28px_rgba(9,74,37,0.14)]">
                Healthy Food
                <br />
                Better Tomorrow
              </div>
              <div className="w-[220px] rounded-xl bg-[#0d6b38] p-1.5 text-white shadow-[0_10px_28px_rgba(9,74,37,0.14)]">
                <div className="rounded-lg border-2 border-white/85 px-4 py-3.5 text-center">
                  <h2 className="mb-0.5 text-[1.35rem] font-extrabold">Bangalore</h2>
                  <p className="text-[0.82rem] font-medium opacity-95">Our City &bull; Our Service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Green Client Strip */}
      <div className="bg-green-900 py-3.5 text-white">
        <div className="mx-auto flex w-full max-w-[1220px] flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            {CLIENT_TYPES.map(({ label, Icon }, idx) => (
              <div
                key={label}
                className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-bold sm:px-4 ${
                  idx !== CLIENT_TYPES.length - 1 ? 'sm:border-r sm:border-white/20' : ''
                }`}
              >
                <Icon className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <a
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3.5 rounded-full bg-brand-yellow px-5 py-2.5 text-ink shadow-[0_6px_16px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-px hover:bg-brand-yellow-hover"
          >
            <div>
              <span className="block text-[0.72rem] font-bold leading-tight">Call / WhatsApp</span>
              <span className="block text-xl font-black leading-tight tracking-wide tabular-nums">
                {PRIMARY_PHONE}
              </span>
            </div>
            <MessageCircle className="h-6 w-6 text-green-900" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="border-b border-line bg-white py-3.5">
        <div className="mx-auto flex w-full max-w-[1220px] flex-wrap items-center justify-between gap-3.5 px-6 text-[0.88rem] font-bold text-ink">
          <span className="inline-flex items-center gap-2">
            <Sprout className="h-4 w-4 text-green-700" aria-hidden="true" />
            Quality Produce
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4 text-green-700" aria-hidden="true" />
            Reliable Supply
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-green-700" aria-hidden="true" />
            Hygienic &amp; Safe Handling
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-green-700" aria-hidden="true" />
            Across Bangalore (Neelsandra &bull; Shantinagar)
          </span>
        </div>
      </div>

      {/* Business Info Section */}
      <section className="border-b border-line bg-white py-11">
        <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-start gap-9 px-6 lg:grid-cols-[1.25fr_0.85fr]">
          <div>
            <h2 className="mb-3.5 text-[1.7rem] font-extrabold text-green-900">
              Fresh Produce for Your Business
            </h2>
            <p className="mb-3.5 text-[1.02rem] font-bold text-green-800">
              We are trusted suppliers of fresh vegetables and fruits to restaurants, hotels, pubs, and bars.
            </p>
            <p className="mb-3 text-[0.98rem] text-ink">
              We provide high-quality produce that is carefully selected for freshness and taste.
            </p>
            <p className="text-[0.98rem] text-ink">
              Our vegetable range includes tomatoes, onions, potatoes, carrots, capsicum, and leafy greens. We also supply fresh fruits such as apples, bananas, oranges, grapes, and seasonal varieties.
            </p>
          </div>

          <div className="rounded-[18px] border border-[#d7ebde] bg-green-50 p-7">
            <h3 className="mb-3 flex items-center gap-2 text-[1.22rem] font-extrabold text-green-900">
              <Package className="h-5 w-5 text-green-700" aria-hidden="true" />
              Delivery &amp; Ordering
            </h3>
            <p className="mb-3 text-[0.95rem] text-ink">
              All products are handled hygienically and delivered in excellent condition. We offer reliable service, competitive prices, and timely delivery.
            </p>
            <p className="mb-3 text-[0.95rem] text-ink">Bulk and regular supply orders are welcome.</p>
            <p className="text-[0.95rem] text-ink">
              For quotations and orders, please{' '}
              <a href={`tel:+91${PRIMARY_PHONE}`} className="font-bold text-green-800 underline">
                call
              </a>{' '}
              or{' '}
              <a
                href={`https://wa.me/${PRIMARY_WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-green-800 underline"
              >
                WhatsApp
              </a>{' '}
              us at <strong className="tabular-nums">{PRIMARY_PHONE}</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Leaf, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
}

export function Navbar({ cartCount }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#ebf2ed] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1220px] items-center justify-between gap-6 px-6 py-3">
        <a href="#" className="flex shrink-0 items-center gap-3.5 whitespace-nowrap">
          <span className="flex flex-col items-center leading-none">
            <Leaf className="mb-[-2px] h-4 w-4 text-green-600" strokeWidth={2.5} aria-hidden="true" />
            <span className="text-[1.6rem] font-black tracking-tight text-green-800">SSY</span>
            <span className="mt-0.5 h-[5px] w-11 rounded-[50%] border-b-[3px] border-[#2ea043]" />
          </span>
          <span className="hidden h-9 w-px bg-[#d2ded7] sm:block" aria-hidden="true" />
          <span className="hidden flex-col sm:flex">
            <span className="text-[1.05rem] font-extrabold leading-tight text-green-800">
              SSY Vegetables &amp; Fruits Suppliers
            </span>
            <span className="text-xs font-medium text-muted">
              Freshness You Can Trust | Quality You Can Count On
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[0.94rem] font-semibold text-ink lg:flex">
          <a href="#catalog" className="shrink-0 whitespace-nowrap transition-colors hover:text-green-800">
            Vegetables &amp; Fruits
          </a>
          <a href="#order-summary" className="shrink-0 whitespace-nowrap transition-colors hover:text-green-800">
            Order Summary
          </a>
          <a href="#logos-slogans" className="shrink-0 whitespace-nowrap transition-colors hover:text-green-800">
            Logos &amp; Slogans
          </a>
        </nav>

        <a
          href="#order-summary"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-green-800 px-4 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-px hover:bg-green-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Order Cart</span>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-yellow px-1.5 text-xs font-extrabold tabular-nums text-ink">
            {cartCount}
          </span>
        </a>
      </div>
    </header>
  );
}

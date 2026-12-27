import { Check, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATALOG_ITEMS,
  CatalogItem,
  FILTER_CATEGORIES,
  FilterCategory,
  PRIMARY_PHONE,
  UNIT_OPTIONS,
  UnitOption,
} from '../data/catalog';

interface CatalogSectionProps {
  selectedCategory: FilterCategory;
  onSelectCategory: (cat: FilterCategory) => void;
  onAddItem: (item: CatalogItem, qty: number, unit: UnitOption) => void;
}

function ProductCard({
  item,
  onAddItem,
}: {
  item: CatalogItem;
  onAddItem: (item: CatalogItem, qty: number, unit: UnitOption) => void;
}) {
  const [qty, setQty] = useState<string>('1');
  const [unit, setUnit] = useState<UnitOption>('KG');
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    const parsed = parseFloat(qty);
    const finalQty = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    onAddItem(item, finalQty, unit);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <div className="flex flex-col justify-between gap-3.5 rounded-[18px] border border-line bg-white p-4.5 transition-all hover:border-green-600 hover:shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[1.45rem]">
            {item.icon}
          </div>
          <span
            className={`whitespace-nowrap text-xs font-semibold ${
              item.featured ? 'text-[#7d5b00]' : 'text-green-800'
            }`}
          >
            {item.featured ? `★ New · ${item.category}` : item.category}
          </span>
        </div>
        <h3 className="mt-2.5 text-[1.03rem] font-extrabold text-ink">{item.name}</h3>
      </div>

      <div className="grid grid-cols-[68px_1fr_auto] items-center gap-2">
        <input
          type="number"
          min="0.5"
          step="0.5"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          aria-label={`Quantity for ${item.name}`}
          className="w-full rounded-[10px] border border-[#cbd9d0] px-2 py-2 text-center text-[0.92rem] font-bold tabular-nums text-ink outline-none focus:border-green-800"
        />
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value as UnitOption)}
          aria-label={`Unit for ${item.name}`}
          className="w-full rounded-[10px] border border-[#cbd9d0] bg-white px-2 py-2 text-[0.88rem] font-semibold text-ink outline-none focus:border-green-800"
        >
          {UNIT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[10px] px-3.5 py-2 text-[0.86rem] font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 ${
            justAdded ? 'bg-wa' : 'bg-green-800 hover:bg-green-900'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function CatalogSection({
  selectedCategory,
  onSelectCategory,
  onAddItem,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchText = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="catalog" className="no-print border-b border-line bg-white py-13">
      <div className="mx-auto w-full max-w-[1220px] px-6">
        <h2 className="mb-1 text-[1.75rem] font-extrabold text-green-900">
          Fresh Produce Catalog
        </h2>
        <p className="mb-6 text-[0.95rem] text-muted">
          Search and add vegetables &amp; fruits to your order list. No prices shown &mdash; wholesale &amp; retail quantities supported.
        </p>

        <div className="mb-5 rounded-[18px] border border-line bg-white p-5 shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
          <div className="mb-4 flex items-center gap-2.5 rounded-xl border-2 border-green-800 bg-white px-3.5 py-2.5">
            <Search className="h-5 w-5 shrink-0 text-green-800" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vegetables, fruits, herbs (e.g., Rocket Lettuce, Yellow Lemon, Green Lemon, Tomato, Apple)..."
              aria-label="Search produce catalog"
              className="w-full border-none bg-transparent text-[0.98rem] text-ink outline-none placeholder:text-muted/80"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            {FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => onSelectCategory(cat.value)}
                  className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[0.88rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 ${
                    active
                      ? 'border-green-900 bg-green-900 text-white'
                      : 'border-[#d5e6dc] bg-green-50 text-green-900 hover:border-green-900 hover:bg-green-900 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-4 text-[0.92rem] font-medium tabular-nums text-muted">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#cbd9d0] p-9 text-center text-muted">
            No produce found matching &ldquo;<strong>{searchQuery}</strong>&rdquo;. Contact us on WhatsApp at{' '}
            <strong className="tabular-nums text-green-900">{PRIMARY_PHONE}</strong> for custom requests.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} onAddItem={onAddItem} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

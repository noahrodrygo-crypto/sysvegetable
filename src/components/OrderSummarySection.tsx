import { Check, ClipboardCopy, MessageCircle, Printer, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CartItem, WHATSAPP_TARGETS } from '../data/catalog';

interface OrderSummarySectionProps {
  cart: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function OrderSummarySection({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: OrderSummarySectionProps) {
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [waTarget, setWaTarget] = useState(WHATSAPP_TARGETS[0].value);
  const [custNotes, setCustNotes] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const totalQty = cart.reduce((acc, item) => acc + Number(item.qty || 0), 0);
  const formattedTotalQty = Number.isInteger(totalQty) ? totalQty : totalQty.toFixed(1);

  const buildSummaryText = () => {
    const name = custName.trim() || 'Not specified';
    const phone = custPhone.trim() || 'Not provided';
    const addr = custAddress.trim() || 'Bangalore';
    const notes = custNotes.trim();

    let text = `*ORDER SLIP - SSY Vegetables & Fruits Suppliers*\n`;
    text += `Customer/Business: ${name}\n`;
    text += `Phone: ${phone}\n`;
    text += `Address: ${addr}\n`;
    if (notes) text += `Instructions: ${notes}\n`;
    text += `\n*Items List (${cart.length}):*\n`;
    cart.forEach((item, i) => {
      text += `${i + 1}. ${item.name} — ${item.qty} ${item.unit}\n`;
    });
    text += `\nPlease confirm rates and dispatch timing.`;
    return text;
  };

  const waHref = `https://wa.me/${waTarget}?text=${encodeURIComponent(buildSummaryText())}`;

  const handleEmptyGuard = () => {
    setFeedback({
      type: 'error',
      message: 'Please add at least one vegetable or fruit from the catalog above first.',
    });
    window.setTimeout(() => setFeedback(null), 3500);
  };

  const handleCopySummary = async () => {
    if (cart.length === 0) {
      handleEmptyGuard();
      return;
    }
    const summary = buildSummaryText();
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setFeedback({ type: 'success', message: 'Order summary text copied to clipboard.' });
      window.setTimeout(() => {
        setCopied(false);
        setFeedback(null);
      }, 2200);
    } catch {
      setFeedback({
        type: 'error',
        message: 'Could not copy automatically. Use the WhatsApp button to share your order.',
      });
    }
  };

  return (
    <section id="order-summary" className="border-b border-line bg-white py-13">
      <div className="mx-auto w-full max-w-[1220px] px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3.5">
          <div>
            <h2 className="mb-1 text-[1.75rem] font-extrabold text-green-900">
              Order Summary &amp; Dispatch Slip
            </h2>
            <p className="text-[0.95rem] text-muted">
              Review all added vegetables and fruits, adjust quantities, and send directly via WhatsApp or Print.
            </p>
          </div>
          <button
            type="button"
            onClick={onClearCart}
            disabled={cart.length === 0}
            className="no-print cursor-pointer rounded-[10px] border-[1.5px] border-green-800 bg-white px-4.5 py-2 text-[0.88rem] font-bold text-green-800 transition-colors hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            Clear Cart
          </button>
        </div>

        <div className="print-only-full grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Left: Selected Items Table */}
          <div className="print-slip rounded-[18px] border border-line bg-white p-5.5 shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[1.15rem] font-extrabold text-green-900">Selected Items List</h3>
              <span className="text-[0.85rem] font-semibold text-muted">
                SSY Vegetables &amp; Fruits Suppliers
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full border-collapse text-[0.9rem]">
                <thead className="bg-green-900 text-white">
                  <tr>
                    <th className="w-12 px-3 py-2.5 text-left text-[0.85rem] font-bold">Sl.</th>
                    <th className="px-3 py-2.5 text-left text-[0.85rem] font-bold">Vegetable / Fruit Name</th>
                    <th className="w-[88px] px-3 py-2.5 text-left text-[0.85rem] font-bold">Qty</th>
                    <th className="w-[90px] px-3 py-2.5 text-left text-[0.85rem] font-bold">Unit</th>
                    <th className="no-print w-[92px] px-3 py-2.5 text-left text-[0.85rem] font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-7 text-center text-muted">
                        Your order cart is empty. Add vegetables or fruits from the catalog above!
                      </td>
                    </tr>
                  ) : (
                    cart.map((item, idx) => (
                      <tr key={item.id} className="border-b border-[#edf3ef] last:border-b-0">
                        <td className="px-3 py-2.5 font-bold tabular-nums">{idx + 1}</td>
                        <td className="px-3 py-2.5 font-bold text-ink">{item.name}</td>
                        <td className="px-3 py-2.5">
                          <input
                            type="number"
                            min="0.5"
                            step="0.5"
                            value={item.qty}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value);
                              if (Number.isFinite(val) && val > 0) {
                                onUpdateQty(item.id, val);
                              }
                            }}
                            aria-label={`Quantity for ${item.name}`}
                            className="w-[62px] rounded-md border border-[#cbd9d0] px-1.5 py-1 text-center font-bold tabular-nums text-ink outline-none focus:border-green-800"
                          />
                        </td>
                        <td className="px-3 py-2.5 font-medium text-ink">{item.unit}</td>
                        <td className="no-print px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#fdecec] px-2.5 py-1 text-xs font-bold text-[#c62828] transition-colors hover:bg-[#fad8d8]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-green-100 px-4 py-3 text-[0.92rem] font-extrabold tabular-nums text-green-900">
              <span>Total Unique Items: {cart.length}</span>
              <span>Total Quantity Count: {formattedTotalQty}</span>
            </div>
          </div>

          {/* Right: Customer / Business Details */}
          <div className="no-print rounded-[18px] border border-[#d5e8dc] bg-green-50 p-6">
            <h3 className="mb-4 text-[1.2rem] font-extrabold text-green-900">
              Customer / Business Details
            </h3>

            <div className="space-y-3.5">
              <div>
                <label htmlFor="custName" className="mb-1.5 block text-[0.84rem] font-bold text-ink">
                  Customer / Business Name *
                </label>
                <input
                  id="custName"
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="e.g., Hotel Taj / Ravi Kumar"
                  className="w-full rounded-[10px] border border-[#cddcd2] bg-white px-3.5 py-2.5 text-[0.92rem] text-ink outline-none focus:border-green-800"
                />
              </div>

              <div>
                <label htmlFor="custPhone" className="mb-1.5 block text-[0.84rem] font-bold text-ink">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="custPhone"
                  type="tel"
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="e.g., 9876543210"
                  className="w-full rounded-[10px] border border-[#cddcd2] bg-white px-3.5 py-2.5 text-[0.92rem] text-ink outline-none focus:border-green-800"
                />
              </div>

              <div>
                <label htmlFor="custAddress" className="mb-1.5 block text-[0.84rem] font-bold text-ink">
                  Delivery Area / Address (Bangalore)
                </label>
                <textarea
                  id="custAddress"
                  rows={2}
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder="Shop / Restaurant Address & Landmark"
                  className="w-full rounded-[10px] border border-[#cddcd2] bg-white px-3.5 py-2.5 text-[0.92rem] text-ink outline-none focus:border-green-800"
                />
              </div>

              <div>
                <label htmlFor="waTarget" className="mb-1.5 block text-[0.84rem] font-bold text-ink">
                  Send Order To WhatsApp Number
                </label>
                <select
                  id="waTarget"
                  value={waTarget}
                  onChange={(e) => setWaTarget(e.target.value)}
                  className="w-full rounded-[10px] border border-[#cddcd2] bg-white px-3.5 py-2.5 text-[0.92rem] text-ink outline-none focus:border-green-800"
                >
                  {WHATSAPP_TARGETS.map((target) => (
                    <option key={target.value} value={target.value}>
                      {target.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="custNotes" className="mb-1.5 block text-[0.84rem] font-bold text-ink">
                  Special Instructions (Optional)
                </label>
                <input
                  id="custNotes"
                  type="text"
                  value={custNotes}
                  onChange={(e) => setCustNotes(e.target.value)}
                  placeholder="e.g., Morning 6 AM delivery, fresh green quality"
                  className="w-full rounded-[10px] border border-[#cddcd2] bg-white px-3.5 py-2.5 text-[0.92rem] text-ink outline-none focus:border-green-800"
                />
              </div>
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-4 rounded-[10px] border px-3.5 py-2.5 text-sm font-semibold ${
                  feedback.type === 'error'
                    ? 'border-[#f1c4c4] bg-[#fdecec] text-[#b42318]'
                    : 'border-[#b7e4c7] bg-[#e9f8ee] text-green-900'
                }`}
              >
                {feedback.message}
              </div>
            )}

            <div className="mt-4 grid gap-2.5">
              {cart.length > 0 ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-wa px-4.5 py-3 text-[0.96rem] font-extrabold text-white transition-colors hover:bg-wa-hover"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send Summarized Order on WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleEmptyGuard}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-wa px-4.5 py-3 text-[0.96rem] font-extrabold text-white transition-colors hover:bg-wa-hover"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send Summarized Order on WhatsApp
                </button>
              )}

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-green-800 bg-white px-4.5 py-2.5 text-[0.92rem] font-bold text-green-900 transition-colors hover:bg-green-100"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-wa" aria-hidden="true" />
                    Order Summary Copied!
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                    Copy Order Summary Text
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-green-800 bg-white px-4.5 py-2.5 text-[0.92rem] font-bold text-green-900 transition-colors hover:bg-green-100"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print Order Slip
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

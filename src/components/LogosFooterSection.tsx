import { Leaf, MapPin, Phone, Sprout } from 'lucide-react';
import { PRIMARY_PHONE, STORE_ADDRESS } from '../data/catalog';

export function LogosFooterSection() {
  const year = new Date().getFullYear();

  return (
    <div className="no-print">
      <section id="logos-slogans" className="bg-[#f7fbf8] py-12">
        <div className="mx-auto w-full max-w-[1220px] px-6">
          <h2 className="mb-1 text-[1.75rem] font-extrabold text-green-900">
            Logos, Slogans &amp; Store Location
          </h2>
          <p className="mb-5 text-[0.95rem] text-muted">
            SSY / S.Y.S Vegetables and Fruits &mdash; Wholesale &amp; Commercial Produce Partner in Bengaluru.
          </p>

          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-line bg-white p-5.5 text-center shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
              <Leaf className="mx-auto mb-2.5 h-5 w-5 text-green-700" aria-hidden="true" />
              <h3 className="mb-1.5 text-[1.03rem] font-extrabold text-green-900">
                Fresh Produce &bull; Stronger Businesses
              </h3>
              <p className="text-[0.88rem] text-muted">
                Consistent daily kitchen supplies engineered for restaurants, pubs, bars, hotels, and caterers.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-5.5 text-center shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
              <Sprout className="mx-auto mb-2.5 h-5 w-5 text-green-700" aria-hidden="true" />
              <h3 className="mb-1.5 text-[1.03rem] font-extrabold text-green-900">
                Healthy Food &bull; Better Tomorrow
              </h3>
              <p className="text-[0.88rem] text-muted">
                Hygienically sorted farm produce delivered fresh every morning across Bangalore.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-5.5 text-center shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
              <MapPin className="mx-auto mb-2.5 h-5 w-5 text-green-700" aria-hidden="true" />
              <h3 className="mb-1.5 text-[1.03rem] font-extrabold text-green-900">
                S.Y.S Store Address
              </h3>
              <p className="text-[0.88rem] text-muted">{STORE_ADDRESS}</p>
            </div>

            <div className="rounded-xl border border-line bg-white p-5.5 text-center shadow-[0_4px_14px_rgba(9,74,37,0.06)]">
              <Phone className="mx-auto mb-2.5 h-5 w-5 text-green-700" aria-hidden="true" />
              <h3 className="mb-1.5 text-[1.03rem] font-extrabold text-green-900">
                Direct Quotations
              </h3>
              <p className="text-[0.88rem] text-muted">
                Call or WhatsApp{' '}
                <strong className="tabular-nums text-green-900">{PRIMARY_PHONE}</strong> for daily wholesale rates and bulk supply orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-green-900 py-5.5 text-center text-[0.88rem] text-[#d6eadc]">
        <div className="mx-auto w-full max-w-[1220px] px-6">
          &copy; {year} SSY (S.Y.S) Vegetables &amp; Fruits Suppliers &bull; Bangalore &bull; Call / WhatsApp:{' '}
          <span className="tabular-nums">{PRIMARY_PHONE}</span>
        </div>
      </footer>
    </div>
  );
}

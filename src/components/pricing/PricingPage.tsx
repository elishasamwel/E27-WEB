import { useState, useEffect } from 'react';
import {
  Building2,
  Laptop,
  MessageCircle,
  Info,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Language, PricingItem } from '../../types';
import {
  getPricing,
  getSettings,
  getWhatsAppCleanNumber,
} from '../../services/storage';

interface PricingPageProps {
  currentLang: Language;
  onNavigate: (page: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const [pricingItems, setPricingItems] = useState<PricingItem[]>(() => getPricing());
  const [settings, setSettings] = useState(() => getSettings());
  const [activeFilter, setActiveFilter] = useState<'all' | 'government' | 'digital'>('all');

  useEffect(() => {
    const handleStorageUpdate = () => {
      setPricingItems(getPricing());
      setSettings(getSettings());
    };
    window.addEventListener('e27_storage_updated', handleStorageUpdate);
    return () => window.removeEventListener('e27_storage_updated', handleStorageUpdate);
  }, []);

  const governmentItems = pricingItems.filter(
    (item) => item.active && item.category === 'government'
  );
  const digitalItems = pricingItems.filter(
    (item) => item.active && item.category === 'digital'
  );

  const showGovernment = activeFilter === 'all' || activeFilter === 'government';
  const showDigital = activeFilter === 'all' || activeFilter === 'digital';

  return (
    <div id="pricing-page-container" className="space-y-12 pb-16">
      {/* Page Header */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20 bg-gray-950 text-white border-b border-gray-800">
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(220, 38, 38, 0.18), transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-red-500">
            Transparent Service Rates
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
            Clear &amp; Affordable Service Pricing
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Upfront facilitation fees for Tanzanian government portals, business registrations, websites, domains, and hosting packages.
          </p>

          {/* Interactive Category Filter */}
          <div className="pt-4 flex justify-center">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-gray-900 border border-gray-800"
              role="tablist"
              aria-label="Filter pricing categories"
            >
              {[
                { id: 'all', label: 'All Services' },
                { id: 'government', label: 'Government Services' },
                { id: 'digital', label: 'Digital Services' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === tab.id}
                  onClick={() => setActiveFilter(tab.id as 'all' | 'government' | 'digital')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    activeFilter === tab.id
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tables Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div
          className={`grid grid-cols-1 gap-8 items-start ${
            showGovernment && showDigital ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'
          }`}
        >
          {/* Government Services Pricing Card */}
          {showGovernment && (
            <div
              id="government-pricing-table"
              className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden"
            >
              <div className="p-6 sm:p-7 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4 bg-gray-50/70 dark:bg-gray-900">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-red-600/20">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      Government Services Pricing
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Portal facilitation &amp; business registration support
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tabular-nums whitespace-nowrap">
                  {governmentItems.length} services
                </span>
              </div>

              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {governmentItems.map((item) => (
                  <li
                    key={item.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-red-600 dark:text-red-500 shrink-0" />
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-red-600 dark:text-red-400 tabular-nums pl-7 sm:pl-0 whitespace-nowrap">
                      {item.priceLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Digital Services Pricing Card */}
          {showDigital && (
            <div
              id="digital-pricing-table"
              className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden"
            >
              <div className="p-6 sm:p-7 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4 bg-gray-50/70 dark:bg-gray-900">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gray-900 dark:bg-gray-800 text-white flex items-center justify-center shrink-0 border border-gray-700">
                    <Laptop className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      Digital Services Pricing
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Web design, domains, hosting &amp; maintenance
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tabular-nums whitespace-nowrap">
                  {digitalItems.length} packages
                </span>
              </div>

              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {digitalItems.map((item) => (
                  <li
                    key={item.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-red-600 dark:text-red-500 shrink-0" />
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-red-600 dark:text-red-400 tabular-nums pl-7 sm:pl-0 whitespace-nowrap">
                      {item.priceLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Statutory / Government Fees Note */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-start gap-3 max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-red-600 dark:text-red-500 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            Government fees charged by RITA, BRELA, TRA, TAUSI, or other authorities may apply separately where required.
          </p>
        </div>
      </section>

      {/* Prominent WhatsApp CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-red-600 via-red-700 to-gray-950 p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-red-200">
              Free Consultation
            </p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white text-balance">
              Need a custom quote? Contact E27 on WhatsApp +255 714 530 815 for a free consultation.
            </h2>
            <p className="text-xs sm:text-sm text-red-100 leading-relaxed">
              Share your requirements directly with our specialists in Chamazi, Temeke, Dar es Salaam for tailored pricing and fast turnaround.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto justify-center">
            <a
              href={`https://wa.me/${getWhatsAppCleanNumber(settings.whatsApp)}?text=Hello%20E27,%20I%20need%20a%20custom%20quote%20and%20free%20consultation.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-gray-100 text-gray-900 font-bold text-xs sm:text-sm transition-colors shadow-lg inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-red-600" />
              <span>WhatsApp +255 714 530 815</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gray-950/70 hover:bg-gray-950 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>View Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

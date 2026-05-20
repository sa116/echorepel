import Price from 'components/price';
import { BuyNowWithCodModal } from 'components/product/cod-form';
import { VariantSelector } from 'components/product/variant-selector';
import { Product } from 'lib/shopify/types';
import { Suspense } from 'react';
import { HeroSlider } from './hero-slider';

const PREPAID_DISCOUNT_PCT = 5;

function RepairCostTicker() {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-red-900/40 bg-red-950/50 px-3 py-2">
      <span className="flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
      </span>
      <span className="text-xs font-semibold text-red-300">
        Avg rat-damage repair bill: <span className="text-red-200">₹40,000+</span>
      </span>
    </div>
  );
}

export function Hero({ product }: { product?: Product }) {
  const images = product?.images.map((img) => ({ url: img.url, altText: img.altText })) ?? [];
  const unitPrice = product ? parseFloat(product.priceRange.maxVariantPrice.amount) : 0;
  const prepaidPrice = Math.round(unitPrice * (1 - PREPAID_DISCOUNT_PCT / 100));

  return (
    <section id="protect" className="relative overflow-hidden bg-[#0a0f1e]">
      {/* Grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(13,148,136,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(13,148,136,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      {/* Glow */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">

          {/* LEFT — content */}
          <div className="w-full lg:w-[52%]">
            <RepairCostTicker />

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
              Rats will destroy your car wiring.{' '}
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                Echo Repel stops them.
              </span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-neutral-400 sm:text-[1.05rem]">
              Ultrasonic rat repellent that mounts under your bonnet. Three-layer protection: variable ultrasonic waves, LED strobe, and vibration-activated smart cycle. Backed by the only 180-day damage refund in this category.
            </p>

            {/* Category badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: '180-Day Damage Refund', color: 'border-brand-700 bg-brand-900/50 text-brand-300' },
                { label: '12-Month Warranty', color: 'border-neutral-700 bg-neutral-800/50 text-neutral-300' },
                { label: '5-Min Install', color: 'border-neutral-700 bg-neutral-800/50 text-neutral-300' },
                { label: 'Works on All Cars + EVs', color: 'border-neutral-700 bg-neutral-800/50 text-neutral-300' },
              ].map((b) => (
                <span key={b.label} className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${b.color}`}>
                  <svg className="h-3 w-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                  </svg>
                  {b.label}
                </span>
              ))}
            </div>

            {product ? (
              <div className="mt-6 space-y-4">
                {/* Price block */}
                <div className="rounded-xl border border-neutral-700/50 bg-neutral-800/40 p-4">
                  <div className="flex flex-wrap items-end gap-3">
                    <span className="text-4xl font-extrabold text-white">
                      <Price
                        amount={product.priceRange.maxVariantPrice.amount}
                        currencyCode={product.priceRange.maxVariantPrice.currencyCode}
                      />
                    </span>
                    {product.compareAtPriceRange?.maxVariantPrice?.amount && (
                      <span className="text-lg text-neutral-500 line-through">
                        <Price
                          amount={product.compareAtPriceRange.maxVariantPrice.amount}
                          currencyCode={product.compareAtPriceRange.maxVariantPrice.currencyCode}
                        />
                      </span>
                    )}
                    <span className="rounded bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                      36% OFF
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-brand-400 font-medium">
                    or ₹{prepaidPrice.toLocaleString('en-IN')} with prepaid — {PREPAID_DISCOUNT_PCT}% instant discount
                  </p>
                </div>

                {/* Variant + CTA */}
                <Suspense fallback={null}>
                  <VariantSelector options={product.options} variants={product.variants} />
                  <div id="hero-buy-btn" className="space-y-2">
                    <BuyNowWithCodModal product={product} />
                    <div className="flex items-center gap-3">
                      <div className="h-px flex-1 bg-neutral-700" />
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">or save more</span>
                      <div className="h-px flex-1 bg-neutral-700" />
                    </div>
                    <BuyNowWithCodModal product={product} prepaidOnly />
                  </div>
                </Suspense>

                {/* Trust strip */}
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-neutral-700/50">
                  {[
                    { icon: '🔒', label: '180-Day Refund' },
                    { icon: '🚚', label: 'Free Shipping' },
                    { icon: '💳', label: 'COD Available' },
                  ].map((b) => (
                    <div key={b.label} className="flex flex-col items-center gap-1 bg-neutral-800/40 px-2 py-3 text-center">
                      <span className="text-base">{b.icon}</span>
                      <span className="text-[10px] font-semibold leading-tight text-neutral-400">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <div className="inline-block rounded-lg bg-brand-600 px-8 py-3 text-base font-bold text-white">
                  Coming Soon
                </div>
                <p className="text-sm text-neutral-500">Connect your Shopify store to enable purchasing.</p>
              </div>
            )}
          </div>

          {/* RIGHT — product image */}
          <div className="w-full lg:w-[48%]">
            <div className="relative overflow-hidden rounded-2xl border border-neutral-700/40 bg-neutral-800/30">
              <HeroSlider images={images} />
              {/* Refund badge overlay */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-brand-700/50 bg-brand-900/80 p-3 backdrop-blur-sm">
                <p className="text-center text-xs font-bold text-brand-300">
                  If rats damage your wiring within 180 days, we refund ₹2,899.
                </p>
                <p className="mt-0.5 text-center text-[10px] text-brand-400">
                  Only damage refund in this category. No fine print.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

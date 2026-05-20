import Price from 'components/price';
import { BuyNowWithCodModal } from 'components/product/cod-form';
import { VariantSelector } from 'components/product/variant-selector';
import { Product } from 'lib/shopify/types';
import { Suspense } from 'react';
import { HeroSlider } from './hero-slider';

const PREPAID_DISCOUNT_PCT = 5;

function LiveThreatBadge() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-red-500/20 bg-red-950/40 px-4 py-2">
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
      </span>
      <span className="text-xs font-bold uppercase tracking-widest text-red-300">
        Avg repair bill: ₹40,000 — rats, not accidents
      </span>
    </div>
  );
}

export function Hero({ product }: { product?: Product }) {
  const images = product?.images.map((img) => ({ url: img.url, altText: img.altText })) ?? [];
  const unitPrice = product ? parseFloat(product.priceRange.maxVariantPrice.amount) : 0;
  const prepaidPrice = Math.round(unitPrice * (1 - PREPAID_DISCOUNT_PCT / 100));

  return (
    <section id="protect" className="relative min-h-[92vh] overflow-hidden bg-[#070d16]">
      {/* Technical grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(#14b8a6 1px, transparent 1px), linear-gradient(90deg, #14b8a6 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      {/* Radial glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-700/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">

          {/* LEFT */}
          <div className="w-full lg:w-[54%]">
            <LiveThreatBadge />

            <h1 className="mt-6 font-[family-name:var(--font-heading)] text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Stop rats from<br />
              <span className="text-brand-400">destroying your car.</span>
            </h1>

            <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-neutral-400">
              Echo Repel mounts under your bonnet and creates a three-layer deterrent field — variable ultrasonic (8–56kHz), LED strobe, and vibration-activated smart cycle. Install once. Forget it.
            </p>

            {/* Key specs row */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                ['180-Day', 'Damage Refund'],
                ['5-Min', 'Install'],
                ['12-Month', 'Warranty'],
                ['All Cars', '+ EVs'],
              ].map(([top, bottom]) => (
                <div key={top} className="rounded-lg border border-neutral-700/60 bg-neutral-800/40 px-3.5 py-2.5 text-center">
                  <div className="text-sm font-black text-white">{top}</div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">{bottom}</div>
                </div>
              ))}
            </div>

            {product ? (
              <div className="mt-8 space-y-4">
                {/* Price */}
                <div className="flex flex-wrap items-end gap-3">
                  <span className="text-5xl font-black text-white">
                    <Price amount={product.priceRange.maxVariantPrice.amount} currencyCode={product.priceRange.maxVariantPrice.currencyCode} />
                  </span>
                  {product.compareAtPriceRange?.maxVariantPrice?.amount && (
                    <span className="mb-1 text-xl text-neutral-600 line-through">
                      <Price amount={product.compareAtPriceRange.maxVariantPrice.amount} currencyCode={product.compareAtPriceRange.maxVariantPrice.currencyCode} />
                    </span>
                  )}
                  <span className="mb-1 rounded bg-red-500 px-2.5 py-1 text-xs font-black text-white tracking-wide">36% OFF</span>
                </div>
                <p className="text-sm font-medium text-brand-400">
                  or ₹{prepaidPrice.toLocaleString('en-IN')} prepaid — {PREPAID_DISCOUNT_PCT}% instant discount
                </p>

                {/* CTAs */}
                <Suspense fallback={null}>
                  <VariantSelector options={product.options} variants={product.variants} />
                  <div id="hero-buy-btn" className="space-y-2 pt-1">
                    <BuyNowWithCodModal product={product} />
                    <div className="flex items-center gap-3">
                      <div className="h-px flex-1 bg-neutral-800" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-600">or pay online · save 5%</span>
                      <div className="h-px flex-1 bg-neutral-800" />
                    </div>
                    <BuyNowWithCodModal product={product} prepaidOnly />
                  </div>
                </Suspense>

                {/* Trust row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-neutral-500">
                  {['🔒 Secure checkout', '🚚 Free shipping on prepaid', '✓ Founder-backed refund'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-8">
                <div className="inline-block rounded-xl bg-brand-600 px-8 py-4 text-base font-black text-white tracking-wide">
                  Coming Soon
                </div>
              </div>
            )}
          </div>

          {/* RIGHT — product image */}
          <div className="w-full lg:w-[46%]">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50">
                <HeroSlider images={images} />
              </div>
              {/* Floating refund badge */}
              <div className="absolute -bottom-4 left-4 right-4 rounded-xl border border-brand-800/60 bg-brand-950/90 p-4 shadow-2xl backdrop-blur-sm sm:left-6 sm:right-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-700/40">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-brand-400">
                      <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">180-Day Rat Damage Refund</p>
                    <p className="text-[11px] text-brand-400">If rats damage your wiring — full ₹2,899 refunded. No fine print.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

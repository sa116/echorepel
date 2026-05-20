import { BuyNowWithCodModal } from 'components/product/cod-form';
import { Product } from 'lib/shopify/types';
import { Suspense } from 'react';

export function FinalCTA({ product }: { product?: Product }) {
  return (
    <section className="relative overflow-hidden bg-[#070d16] py-20 sm:py-28">
      {/* Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: 'linear-gradient(#14b8a6 1px, transparent 1px), linear-gradient(90deg, #14b8a6 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-700/6 blur-[120px]" />

      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="mb-4 text-[11px] font-black uppercase tracking-[0.25em] text-brand-400">
          Protect your car today
        </p>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
          Stop the next ₹40,000 bill<br />
          <span className="text-brand-400">before it happens.</span>
        </h2>
        <p className="mt-5 text-neutral-400">
          180-day damage refund · 12-month warranty · Free shipping on prepaid
        </p>

        <div className="mx-auto mt-8 w-full max-w-sm">
          {product ? (
            <Suspense fallback={null}>
              <div className="space-y-2">
                <BuyNowWithCodModal product={product} />
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-neutral-800" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-600">or pay online · save 5%</span>
                  <div className="h-px flex-1 bg-neutral-800" />
                </div>
                <BuyNowWithCodModal product={product} prepaidOnly />
              </div>
            </Suspense>
          ) : (
            <div className="rounded-xl bg-brand-600 px-8 py-4 text-base font-black text-white">Coming Soon</div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-600">
          <span>✓ Trademarked in India</span>
          <span>✓ Founded in Thane, Maharashtra</span>
          <span>✓ Founder-backed refund policy</span>
        </div>

        <p className="mt-6 text-sm text-neutral-600">
          Questions?{' '}
          <a href="https://wa.me/918080280252" className="text-brand-400 underline underline-offset-2">
            WhatsApp +91 80802 80252
          </a>
          {' '}or{' '}
          <a href="mailto:hello@echorepel.in" className="text-brand-400 underline underline-offset-2">
            hello@echorepel.in
          </a>
          {' '}· 10am–7pm IST, Mon–Sat
        </p>
      </div>
    </section>
  );
}

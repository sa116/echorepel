import { BuyNowWithCodModal } from 'components/product/cod-form';
import { Product } from 'lib/shopify/types';
import { Suspense } from 'react';

export function FinalCTA({ product }: { product?: Product }) {
  return (
    <section className="relative overflow-hidden bg-[#0a0f1e] py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(13,148,136,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(13,148,136,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/5 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Protect your car&apos;s wiring from rats.
        </h2>
        <p className="mt-4 text-lg text-neutral-400">
          180-day damage refund. 12-month warranty. Free shipping on prepaid.
        </p>

        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="w-full max-w-sm">
            {product ? (
              <Suspense fallback={null}>
                <div className="space-y-2">
                  <BuyNowWithCodModal product={product} />
                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-neutral-700" />
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">or save more</span>
                    <div className="h-px flex-1 bg-neutral-700" />
                  </div>
                  <BuyNowWithCodModal product={product} prepaidOnly />
                </div>
              </Suspense>
            ) : (
              <div className="rounded-lg bg-brand-600 px-8 py-4 text-base font-bold text-white">
                Coming Soon
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-brand-500">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
            </svg>
            Trademarked in India
          </span>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-brand-500">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
            </svg>
            Founded in Thane, Maharashtra
          </span>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-brand-500">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
            </svg>
            Founder-backed refund policy
          </span>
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

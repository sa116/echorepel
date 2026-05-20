'use client';

import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';

const faqs = [
  {
    q: 'Will the ultrasonic sound bother me or my pets?',
    a: 'No. The 8kHz–56kHz range is mostly above what adult humans can hear. Cats and dogs can detect some of it but are not harmed — they simply won\'t approach the engine bay, which is exactly what we want.',
  },
  {
    q: 'Will it drain my car battery?',
    a: 'No. Echo Repel pulls roughly 50mA in standby and 150mA when active. Your car\'s clock and security system consume more than this combined. We\'ve tested 30-day parked scenarios on stock batteries with no measurable drain.',
  },
  {
    q: 'What if rats still come back within 180 days?',
    a: 'That\'s exactly what the 180-day damage refund is for. If rats cause wiring damage during the refund window, you get your full ₹2,899 back. Just send the mechanic\'s diagnosis + photos to hello@echorepel.in.',
  },
  {
    q: 'Does it work in monsoon? My basement floods sometimes.',
    a: 'The body is fire-resistant ABS with internal moisture sealing. We\'ve field-tested it in real Thane parking conditions through monsoon with no water-related failures. We don\'t claim IP67 waterproofing — we haven\'t done certified lab testing and we want to be honest about that. If your basement floods to engine-bay level, you have bigger problems than rats.',
  },
  {
    q: 'Does this work for EVs (Creta EV, Nexon EV, MG ZS EV)?',
    a: 'Yes. EV wiring is more expensive to repair than ICE wiring, which makes Echo Repel more valuable on an EV, not less. Use the EV\'s auxiliary 12V battery or 4xAA battery mode for total isolation.',
  },
  {
    q: 'My car insurance is comprehensive — won\'t they cover rat damage?',
    a: 'Sometimes. Often they dispute the claim and require multiple inspections, deductibles, and long waiting periods. Search "rat damage insurance claim disputed" on any Indian car forum — months of back and forth for ₹40,000+ payouts. Insurance is a backstop, not a prevention plan. Echo Repel costs less than the deductible on most disputed claims.',
  },
  {
    q: 'Is this another fake Chinese product?',
    a: 'The hardware is manufactured in China to our specification — we\'ll be honest about that, because every brand in this category (including CARCAT) sources components the same way. What\'s different: Echo Repel is Indian-trademarked, warranty and refund are founder-backed, and support is run by us — not a Chinese reseller. A pure white-label seller cannot offer a 180-day damage refund. We are the brand.',
  },
  {
    q: 'What\'s the difference between this and CARCAT?',
    a: 'CARCAT is the longest-running brand in this category and a legitimate product. They retail at ₹3,600 with no damage refund. Echo Repel retails at ₹2,899 with the 180-day damage refund included. We respect CARCAT — they built this category in India. We just believe a brand should stand behind its claims with a refund, not just a warranty.',
  },
  {
    q: 'How does the 5% prepaid discount work?',
    a: 'It\'s automatically applied at checkout when you choose UPI, card, or net banking. No code to enter. You pay ₹2,754 instead of ₹2,899. Free shipping applies on prepaid orders. COD orders pay ₹2,899 + ₹49 shipping.',
  },
  {
    q: 'Can I install it on a bike or commercial vehicle?',
    a: 'Echo Repel is designed for cars (50 sq.m. coverage). For bikes, the open chassis makes ultrasonic less effective. For trucks and buses, install two units — one near the engine, one near the cabin wiring.',
  },
];

export function FAQ() {
  return (
    <section className="bg-[#0a0f1e] py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
            FAQs
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Questions before you buy
          </h2>
        </div>

        <div className="mt-10 divide-y divide-neutral-800">
          {faqs.map((faq) => (
            <Disclosure key={faq.q} as="div" className="py-4">
              <DisclosureButton className="flex w-full items-start justify-between gap-4 text-left">
                {({ open }) => (
                  <>
                    <span className="font-semibold text-white">{faq.q}</span>
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-700 text-brand-400">
                      {open ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M4 10a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H4.75A.75.75 0 0 1 4 10Z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                        </svg>
                      )}
                    </span>
                  </>
                )}
              </DisclosureButton>
              <DisclosurePanel className="mt-3 pr-8 text-sm leading-relaxed text-neutral-400">
                {faq.a}
              </DisclosurePanel>
            </Disclosure>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-neutral-700/50 bg-neutral-800/30 p-5 text-center">
          <p className="font-semibold text-white">Still have questions?</p>
          <p className="mt-1 text-sm text-neutral-400">
            WhatsApp{' '}
            <a href="https://wa.me/918080280252" className="text-brand-400 underline underline-offset-2">
              +91 80802 80252
            </a>
            {' '}— real human, founder team, replies within an hour (10am–7pm IST, Mon–Sat).
          </p>
          <p className="mt-1 text-sm text-neutral-400">
            Email:{' '}
            <a href="mailto:hello@echorepel.in" className="text-brand-400 underline underline-offset-2">
              hello@echorepel.in
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

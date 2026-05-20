import Link from 'next/link';

const { COMPANY_NAME, SITE_NAME } = process.env;

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2026 + (currentYear > 2026 ? `-${currentYear}` : '');
  const copyrightName = COMPANY_NAME || SITE_NAME || 'Echo Repel';

  return (
    <footer className="border-t border-neutral-800 bg-[#0a0f1e] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-500">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-white">
                  <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
                  <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.061Z" />
                </svg>
              </span>
              <span className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                ECHO<span className="text-brand-400">REPEL</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-neutral-500">
              Protect your car&apos;s wiring from rats. Backed by the only 180-day damage refund in this category.
            </p>
            <p className="mt-3 text-xs text-neutral-600">
              Trademark registered in India (Class 9 + Class 5)
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/#protect', label: 'Buy Now' },
                { href: '/#faq', label: 'FAQ' },
                { href: 'mailto:hello@echorepel.in', label: 'Contact Us' },
                { href: 'https://wa.me/918080280252', label: 'WhatsApp Support' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-neutral-500 hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">Policies</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Service' },
                { href: '/refund-policy', label: '180-Day Damage Refund Policy' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-neutral-500 hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-sm text-neutral-600">
          <p>&copy; {copyrightDate} {copyrightName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

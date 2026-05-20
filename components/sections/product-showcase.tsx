const competitors = [
  {
    name: 'Echo Repel',
    highlight: true,
    cost: '₹2,899 one-time',
    reapply: 'Never',
    effective: '✓ Months+',
    smell: 'None',
    install: '5 minutes',
    refund: '180-day refund',
    portable: 'Yes',
  },
  {
    name: 'Naphthalene',
    highlight: false,
    cost: '₹200 (recurring)',
    reapply: 'Every 5–7 days',
    effective: '✗ Rats adapt',
    smell: 'Strong, lingers',
    install: '1 min weekly',
    refund: 'None',
    portable: 'n/a',
  },
  {
    name: 'Sprays (3M, Wurth)',
    highlight: false,
    cost: '₹500–1,500 recur.',
    reapply: 'Every 30–45 days',
    effective: '~50% (Amazon)',
    smell: 'Strong',
    install: '5 min recurring',
    refund: 'None',
    portable: 'n/a',
  },
  {
    name: 'Dealer Rat-Mesh',
    highlight: false,
    cost: '₹18,000–25,000',
    reapply: 'Never',
    effective: '✓ Yes',
    smell: 'None',
    install: '3–4 hrs at dealer',
    refund: 'None',
    portable: '✗ Permanent',
  },
];

const rows: { key: keyof typeof competitors[0]; label: string }[] = [
  { key: 'cost', label: 'Cost' },
  { key: 'reapply', label: 'Reapplication' },
  { key: 'effective', label: 'Effective after month 1' },
  { key: 'smell', label: 'Cabin smell' },
  { key: 'install', label: 'Install time' },
  { key: 'refund', label: 'Damage refund' },
  { key: 'portable', label: 'Portable / removable' },
];

export function ProductShowcase() {
  return (
    <section className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-brand-400">
            The comparison
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Every alternative falls short
          </h2>
          <p className="mt-5 text-neutral-400">
            Every other solution either stops working within weeks, costs more over time, or both.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mx-auto mt-12 hidden max-w-5xl overflow-hidden rounded-2xl border border-neutral-800 sm:block">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="bg-neutral-900/80 px-5 py-4 text-left text-[10px] font-black uppercase tracking-widest text-neutral-500" />
                {competitors.map((c) => (
                  <th
                    key={c.name}
                    className={`px-4 py-4 text-center text-xs font-black uppercase tracking-wide ${
                      c.highlight
                        ? 'bg-brand-900/60 text-brand-300'
                        : 'bg-neutral-900/60 text-neutral-500'
                    }`}
                  >
                    {c.name}
                    {c.highlight && (
                      <span className="ml-1.5 rounded bg-brand-600 px-1.5 py-0.5 text-[9px] text-white">✓ YOURS</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={row.key} className="border-t border-neutral-800/60">
                  <td className="bg-neutral-900/40 px-5 py-3.5 text-xs font-semibold text-neutral-500">{row.label}</td>
                  {competitors.map((c) => (
                    <td
                      key={c.name}
                      className={`px-4 py-3.5 text-center text-sm ${
                        c.highlight
                          ? 'bg-brand-900/20 font-semibold text-brand-300'
                          : 'text-neutral-500'
                      }`}
                    >
                      {c[row.key] as string}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-3 sm:hidden">
          {competitors.map((c) => (
            <div
              key={c.name}
              className={`rounded-2xl border p-4 ${
                c.highlight
                  ? 'border-brand-700/50 bg-brand-900/25'
                  : 'border-neutral-800 bg-neutral-900/40'
              }`}
            >
              <h3 className={`mb-3 font-bold ${c.highlight ? 'text-brand-300' : 'text-neutral-400'}`}>
                {c.name}
                {c.highlight && <span className="ml-2 rounded bg-brand-700 px-2 py-0.5 text-[10px] text-white">YOUR CHOICE</span>}
              </h3>
              <div className="space-y-2">
                {rows.map((row) => (
                  <div key={row.key} className="flex items-start justify-between gap-3 text-xs">
                    <span className="text-neutral-600">{row.label}</span>
                    <span className={`text-right font-medium ${c.highlight ? 'text-brand-300' : 'text-neutral-500'}`}>
                      {c[row.key] as string}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-neutral-700">
          Competitor data from Amazon listings, authorized service center quotes, and Team-BHP threads. Accurate as of May 2026.
        </p>

      </div>
    </section>
  );
}
